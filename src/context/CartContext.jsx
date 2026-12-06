import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { calculateTotals } from '../utils/cart';

const STORAGE_KEY = 'yumbox-cart-v1';
const MAX_QUANTITY = 99;

const CartContext = createContext(null);

function readStoredCart() {
  if (typeof window === 'undefined') return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter(
        (item) =>
          item &&
          item.product &&
          typeof item.product.id === 'string' &&
          typeof item.product.name === 'string' &&
          Number.isFinite(item.product.price) &&
          Number.isInteger(item.quantity) &&
          item.quantity > 0,
      )
      .map((item) => ({
        product: item.product,
        quantity: Math.min(item.quantity, MAX_QUANTITY),
      }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage can be disabled (private mode, quota); the cart still works in memory.
    }
  }, [items]);

  const addItem = useCallback((product, quantity = 1) => {
    setItems((current) => {
      const existing = current.find((item) => item.product.id === product.id);

      if (existing) {
        return current.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, MAX_QUANTITY) }
            : item,
        );
      }

      return [...current, { product, quantity: Math.min(quantity, MAX_QUANTITY) }];
    });

    setToast({ product, id: Date.now(), quantity });
  }, []);

  const incrementItem = useCallback((productId) => {
    setItems((current) =>
      current.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: Math.min(item.quantity + 1, MAX_QUANTITY) }
          : item,
      ),
    );
  }, []);

  const decrementItem = useCallback((productId) => {
    setItems((current) =>
      current.map((item) =>
        item.product.id === productId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      ),
    );
  }, []);

  const removeItem = useCallback((productId) => {
    setItems((current) => current.filter((item) => item.product.id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const quantityOf = useCallback(
    (productId) => items.find((item) => item.product.id === productId)?.quantity ?? 0,
    [items],
  );

  const totals = useMemo(() => calculateTotals(items), [items]);

  const value = useMemo(
    () => ({
      items,
      totals,
      toast,
      addItem,
      incrementItem,
      decrementItem,
      removeItem,
      clearCart,
      quantityOf,
      dismissToast,
    }),
    [
      items,
      totals,
      toast,
      addItem,
      incrementItem,
      decrementItem,
      removeItem,
      clearCart,
      quantityOf,
      dismissToast,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used inside <CartProvider>');
  }

  return context;
}
