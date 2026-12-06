import { useCallback, useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { Contacts } from './components/Contacts';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { MobileMenu } from './components/MobileMenu';
import { ProductGrid } from './components/ProductGrid';
import { Toast } from './components/Toast';
import { useCart } from './context/CartContext';
import { heroSets, products } from './data/products';

export default function App() {
  const { toast, dismissToast } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const openCart = useCallback(() => {
    dismissToast();
    setIsMenuOpen(false);
    setIsCartOpen(true);
  }, [dismissToast]);

  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const openMenu = useCallback(() => {
    dismissToast();
    setIsCartOpen(false);
    setIsMenuOpen(true);
  }, [dismissToast]);

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  const openCheckout = useCallback(() => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  }, []);

  const closeCheckout = useCallback(() => setIsCheckoutOpen(false), []);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 961px)');
    const handleChange = (event) => {
      if (event.matches) setIsMenuOpen(false);
    };

    query.addEventListener?.('change', handleChange);
    return () => query.removeEventListener?.('change', handleChange);
  }, []);

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Перейти до вмісту
      </a>

      <Header onOpenCart={openCart} onOpenMenu={openMenu} />

      <main id="main">
        <HeroSlider sets={heroSets} onOpenCart={openCart} />
        <ProductGrid products={products} onOpenCart={openCart} />
        <Contacts />
      </main>

      <CartDrawer open={isCartOpen} onClose={closeCart} onCheckout={openCheckout} />
      <CheckoutModal open={isCheckoutOpen} onClose={closeCheckout} />
      <MobileMenu open={isMenuOpen} onClose={closeMenu} onOpenCart={openCart} />
      {!isCartOpen && !isCheckoutOpen && !isMenuOpen && (
        <Toast toast={toast} onOpenCart={openCart} onDismiss={dismissToast} />
      )}
    </div>
  );
}
