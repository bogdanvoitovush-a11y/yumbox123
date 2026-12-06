import { useRef } from 'react';
import { useCart } from '../context/CartContext';
import { useDialog } from '../hooks/useDialog';
import {
  DISCOUNT_RATE,
  DISCOUNT_THRESHOLD,
  formatMoney,
} from '../utils/cart';
import { IconCart, IconCheck, IconClose, IconTrash } from './Icons';
import { QuantityControl } from './QuantityControl';

const formatCartMoney = (value) => formatMoney(value, '₴');

export function CartDrawer({ open, onClose, onCheckout }) {
  const drawerRef = useRef(null);
  const {
    items,
    totals,
    incrementItem,
    decrementItem,
    removeItem,
  } = useCart();

  useDialog({ open, onClose, dialogRef: drawerRef });

  if (!open) return null;

  const progress = Math.min(100, (totals.subtotal / DISCOUNT_THRESHOLD) * 100);

  return (
    <div className="drawer-layer" role="presentation">
      <button
        type="button"
        className="drawer-backdrop"
        aria-label="Закрити кошик"
        onClick={onClose}
        tabIndex={-1}
      />

      <aside
        className="cart-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        tabIndex={-1}
      >
        <header className="cart-drawer__header">
          <div>
            <h2 id="cart-title">Кошик</h2>
            <p>
              {totals.itemCount > 0
                ? `${totals.itemCount} шт · ${formatCartMoney(totals.subtotal)}`
                : 'Поки порожньо'}
            </p>
          </div>
          <button
            type="button"
            className="icon-button icon-button--ghost"
            onClick={onClose}
            aria-label="Закрити кошик"
            data-autofocus
          >
            <IconClose />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="cart-empty">
            <span className="cart-empty__icon" aria-hidden="true">
              <IconCart size={34} />
            </span>
            <h3>У кошику ще нічого немає</h3>
            <p>Додай сет із каталогу — і він з’явиться тут.</p>
            <a className="button button--orange" href="#catalog" onClick={onClose}>
              До каталогу
            </a>
          </div>
        ) : (
          <>
            <div className="cart-drawer__body">
              <ul className="cart-list" aria-label="Товари в кошику">
                {items.map(({ product, quantity }) => (
                  <li className="cart-item" key={product.id}>
                    <div className="cart-item__top">
                      <div className="cart-item__thumb">
                        <img
                          src={product.image}
                          alt=""
                          width="96"
                          height="96"
                          loading="lazy"
                        />
                      </div>

                      <div className="cart-item__info">
                        <h3>{product.name}</h3>
                        <p>
                          {product.variant} · {product.weight} г
                        </p>
                        <span className="cart-item__old">{formatCartMoney(product.oldPrice)}</span>
                      </div>

                      <button
                        type="button"
                        className="cart-item__remove"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Видалити ${product.name}, ${product.variant} з кошика`}
                        title="Видалити товар"
                      >
                        <IconTrash size={17} />
                      </button>
                    </div>

                    <div className="cart-item__bottom">
                      <strong className="cart-item__price">
                        {formatCartMoney(product.price * quantity)}
                      </strong>
                      <QuantityControl
                        quantity={quantity}
                        label={`${product.name}, ${product.variant}`}
                        onDecrement={() => decrementItem(product.id)}
                        onIncrement={() => incrementItem(product.id)}
                      />
                    </div>
                  </li>
                ))}
              </ul>

              <div
                className={`discount-meter ${totals.discountApplied ? 'is-complete' : ''}`}
              >
                <div className="discount-meter__text">
                  {totals.discountApplied ? (
                    <>
                      <IconCheck size={16} />
                      <span>
                        Знижку {DISCOUNT_RATE * 100}% застосовано. Економія{' '}
                        <strong>{formatCartMoney(totals.discount)}</strong>
                      </span>
                    </>
                  ) : (
                    <>
                      <span>
                        До знижки {DISCOUNT_RATE * 100}% залишилось{' '}
                        <strong>{formatCartMoney(totals.remainingForDiscount)}</strong>
                      </span>
                      <span>{Math.round(progress)}%</span>
                    </>
                  )}
                </div>
                <div
                  className="discount-meter__bar"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={DISCOUNT_THRESHOLD}
                  aria-valuenow={Math.min(totals.subtotal, DISCOUNT_THRESHOLD)}
                  aria-label={`Прогрес до знижки ${DISCOUNT_RATE * 100}%`}
                >
                  <span style={{ width: `${progress}%` }} />
                </div>
              </div>
            </div>

            <footer className="cart-drawer__footer">
              <dl className="cart-summary">
                <div>
                  <dt>Товари ({totals.itemCount})</dt>
                  <dd>{formatCartMoney(totals.subtotal)}</dd>
                </div>
                {totals.discountApplied && (
                  <div className="is-discount">
                    <dt>Знижка {DISCOUNT_RATE * 100}%</dt>
                    <dd>−{formatCartMoney(totals.discount)}</dd>
                  </div>
                )}
                <div>
                  <dt>Доставка</dt>
                  <dd>{formatCartMoney(totals.delivery)}</dd>
                </div>
              </dl>

              <div className="cart-total">
                <span>Разом</span>
                <strong>{formatCartMoney(totals.total)}</strong>
              </div>

              <button
                type="button"
                className="button button--orange button--wide cart-checkout"
                onClick={onCheckout}
              >
                Оформити за {formatCartMoney(totals.total)}
              </button>
              <p className="cart-drawer__note">
                Оплата готівкою або карткою при отриманні
              </p>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
