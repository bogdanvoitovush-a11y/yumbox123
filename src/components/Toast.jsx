import { useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { formatMoney } from '../utils/cart';
import { IconCheck, IconClose } from './Icons';

export function Toast({ toast, onOpenCart, onDismiss }) {
  const { totals } = useCart();

  useEffect(() => {
    if (!toast) return undefined;

    const timer = window.setTimeout(onDismiss, 4500);
    return () => window.clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  return (
    <div className="toast" role="status" aria-live="polite">
      <span className="toast__check" aria-hidden="true">
        <IconCheck size={18} />
      </span>
      <img className="toast__image" src={toast.product.image} alt="" width="48" height="48" />
      <div className="toast__copy">
        <strong>Додано в кошик</strong>
        <span>
          {toast.product.name} · {formatMoney(toast.product.price)}
        </span>
      </div>
      <button
        type="button"
        className="toast__action"
        onClick={() => {
          onDismiss();
          onOpenCart();
        }}
      >
        Кошик
        <span aria-hidden="true">{totals.itemCount}</span>
      </button>
      <button
        type="button"
        className="toast__close"
        onClick={onDismiss}
        aria-label="Закрити повідомлення"
      >
        <IconClose size={16} />
      </button>
      <span className="toast__timer" aria-hidden="true" />
    </div>
  );
}
