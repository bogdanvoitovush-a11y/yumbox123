import { useCart } from '../context/CartContext';
import { formatMoney } from '../utils/cart';
import { IconMenu } from './Icons';

const links = [
  { href: '#catalog', label: 'Каталог' },
  { href: '#catering', label: 'Кейтеринг' },
  { href: '#about', label: 'Про нас' },
  { href: '#contacts', label: 'Контакти' },
];

export function Logo({ onClick }) {
  return (
    <a className="brand" href="#top" aria-label="Yumbox — на початок сторінки" onClick={onClick}>
      <span className="brand__mark" aria-hidden="true" />
      <span className="brand__word">
        <span className="brand__yum">yum</span>
        <span className="brand__box">box</span>
      </span>
    </a>
  );
}

export function Header({ onOpenCart, onOpenMenu }) {
  const { totals } = useCart();
  const hasItems = totals.itemCount > 0;

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Logo />

        <nav className="main-nav" aria-label="Головна навігація">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <button
            type="button"
            className={`cart-pill ${hasItems ? 'is-filled' : ''}`}
            onClick={onOpenCart}
            aria-haspopup="dialog"
            aria-label={
              hasItems
                ? `Відкрити кошик: ${totals.itemCount} товарів на ${formatMoney(totals.subtotal)}`
                : 'Відкрити кошик'
            }
          >
            {hasItems && (
              <span className="cart-pill__count" aria-hidden="true">
                {totals.itemCount}
              </span>
            )}
            <span className="cart-pill__amount">
              {hasItems ? formatMoney(totals.subtotal) : 'Кошик'}
            </span>
          </button>

          <button
            type="button"
            className="burger"
            onClick={onOpenMenu}
            aria-label="Відкрити меню"
            aria-haspopup="dialog"
          >
            <span className="burger__label">Меню</span>
            <IconMenu size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}
