import { useRef } from 'react';
import { useCart } from '../context/CartContext';
import { useDialog } from '../hooks/useDialog';
import { formatMoney } from '../utils/cart';
import { Logo } from './Header';
import { IconClose } from './Icons';

const links = [
  { href: '#catalog', label: 'Каталог' },
  { href: '#catering', label: 'Кейтеринг' },
  { href: '#about', label: 'Про нас' },
  { href: '#contacts', label: 'Контакти' },
];

export function MobileMenu({ open, onClose, onOpenCart }) {
  const menuRef = useRef(null);
  const { totals } = useCart();
  useDialog({ open, onClose, dialogRef: menuRef });

  if (!open) return null;

  return (
    <div className="mobile-menu-layer">
      <div
        className="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Мобільне меню"
        tabIndex={-1}
      >
        <div className="mobile-menu__header">
          <Logo onClick={onClose} />
          <div className="mobile-menu__top">
            <span>Меню</span>
            <button
              type="button"
              className="mobile-menu__close"
              onClick={onClose}
              aria-label="Закрити меню"
              data-autofocus
            >
              <IconClose size={24} />
            </button>
          </div>
        </div>

        {totals.itemCount > 0 && (
          <button
            type="button"
            className="mobile-menu__cart"
            onClick={() => {
              onClose();
              onOpenCart();
            }}
          >
            <span className="cart-pill__count" aria-hidden="true">
              {totals.itemCount}
            </span>
            <span>{formatMoney(totals.subtotal)}</span>
          </button>
        )}

        <nav className="mobile-menu__nav" aria-label="Мобільна навігація">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={onClose}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
