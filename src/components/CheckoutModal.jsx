import { useEffect, useMemo, useRef, useState } from 'react';
import { useCart } from '../context/CartContext';
import { useDialog } from '../hooks/useDialog';
import {
  DELIVERY_METHODS,
  calculateTotals,
  createOrderArray,
  createOrderNumber,
  formatMoney,
} from '../utils/cart';
import { IconCheck, IconClose, IconTruck } from './Icons';

const initialForm = {
  name: '',
  phone: '',
  address: '',
  comment: '',
};

function validateForm(form, deliveryMethod) {
  const errors = {};

  if (form.name.trim().length < 2) {
    errors.name = 'Вкажіть ім’я — мінімум 2 символи.';
  }

  const digits = form.phone.replace(/\D/g, '');
  if (!/^(380|0)\d{9}$/.test(digits)) {
    errors.phone = 'Вкажіть телефон у форматі +380 99 123 45 67.';
  }

  if (deliveryMethod === DELIVERY_METHODS.delivery && form.address.trim().length < 5) {
    errors.address = 'Вкажіть вулицю, будинок і квартиру.';
  }

  return errors;
}

export function CheckoutModal({ open, onClose }) {
  const dialogRef = useRef(null);
  const { items, clearCart } = useCart();
  const [form, setForm] = useState(initialForm);
  const [deliveryMethod, setDeliveryMethod] = useState(DELIVERY_METHODS.delivery);
  const [errors, setErrors] = useState({});
  const [placedOrder, setPlacedOrder] = useState(null);

  useDialog({ open, onClose, dialogRef });

  const totals = useMemo(
    () => calculateTotals(items, deliveryMethod),
    [items, deliveryMethod],
  );

  useEffect(() => {
    if (!open) return;
    setPlacedOrder(null);
    setErrors({});
  }, [open]);

  useEffect(() => {
    if (placedOrder) {
      window.requestAnimationFrame(() => {
        document.getElementById('checkout-success')?.focus();
      });
    }
  }, [placedOrder]);

  if (!open) return null;

  const updateField = (field) => (event) => {
    const { value } = event.target;
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const handleDeliveryChange = (method) => {
    setDeliveryMethod(method);
    setErrors((current) => {
      if (method === DELIVERY_METHODS.pickup && current.address) {
        const next = { ...current };
        delete next.address;
        return next;
      }
      return current;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (items.length === 0) return;

    const nextErrors = validateForm(form, deliveryMethod);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstField = Object.keys(nextErrors)[0];
      document.getElementById(`checkout-${firstField}`)?.focus();
      return;
    }

    const order = createOrderArray(items);
    const orderNumber = createOrderNumber();
    const customer = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      deliveryMethod,
      address:
        deliveryMethod === DELIVERY_METHODS.delivery ? form.address.trim() : 'Самовивіз',
      comment: form.comment.trim(),
    };

    const placed = {
      order,
      orderNumber,
      customer,
      totals: { ...totals },
    };

    // The assignment asks for the order as an array in the console.
    console.info('Yumbox · нове замовлення (масив):');
    console.log(order);
    console.table(order);
    console.log('Yumbox · дані замовлення:', {
      orderNumber,
      customer,
      totals: placed.totals,
    });

    setPlacedOrder(placed);
    clearCart();
  };

  return (
    <div className="modal-layer">
      <button
        type="button"
        className="modal-backdrop"
        aria-label="Закрити оформлення замовлення"
        onClick={onClose}
        tabIndex={-1}
      />

      <div
        className="checkout-modal"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        tabIndex={-1}
      >
        <header className="checkout-modal__header">
          <div>
            <span className="checkout-modal__step">
              {placedOrder ? 'Готово' : 'Крок 1 із 1'}
            </span>
            <h2 id="checkout-title">
              {placedOrder ? 'Замовлення прийнято' : 'Оформлення замовлення'}
            </h2>
          </div>
          <button
            type="button"
            className="icon-button icon-button--ghost"
            onClick={onClose}
            aria-label="Закрити вікно оформлення"
          >
            <IconClose />
          </button>
        </header>

        {placedOrder ? (
          <div
            className="checkout-success"
            id="checkout-success"
            tabIndex={-1}
            aria-live="polite"
          >
            <span className="checkout-success__icon" aria-hidden="true">
              <IconCheck size={42} />
            </span>
            <p className="checkout-success__number">Замовлення {placedOrder.orderNumber}</p>
            <h3>Дякуємо, {placedOrder.customer.name}!</h3>
            <p>
              Ми зв’яжемося з тобою за номером {placedOrder.customer.phone}, щоб
              підтвердити деталі.
            </p>

            <div className="checkout-success__summary">
              <div>
                <span>До сплати</span>
                <strong>{formatMoney(placedOrder.totals.total)}</strong>
              </div>
              <div>
                <span>Отримання</span>
                <strong>
                  {placedOrder.customer.deliveryMethod === DELIVERY_METHODS.pickup
                    ? 'Самовивіз'
                    : 'Доставка'}
                </strong>
              </div>
              <div>
                <span>Позицій</span>
                <strong>{placedOrder.totals.itemCount} шт.</strong>
              </div>
            </div>

            <p className="checkout-success__console">
              Масив замовлення виведено в консоль. Відкрий DevTools → Console, щоб
              побачити <code>order</code>.
            </p>

            <button
              type="button"
              className="button button--orange button--wide"
              onClick={onClose}
              data-autofocus
            >
              Продовжити покупки
            </button>
          </div>
        ) : (
          <form className="checkout-form" onSubmit={handleSubmit} noValidate>
            <div className="checkout-form__fields">
              <div className="checkout-form__intro">
                <h3>Куди привезти?</h3>
                <p>Заповни контакти — і ми підтвердимо замовлення дзвінком.</p>
              </div>

              <div className="form-grid">
                <label className="field">
                  <span>Ім’я *</span>
                  <input
                    id="checkout-name"
                    name="name"
                    type="text"
                    autoComplete="given-name"
                    placeholder="Олена"
                    value={form.name}
                    onChange={updateField('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'checkout-name-error' : undefined}
                    data-autofocus
                  />
                  {errors.name && (
                    <small className="field__error" id="checkout-name-error">
                      {errors.name}
                    </small>
                  )}
                </label>

                <label className="field">
                  <span>Телефон *</span>
                  <input
                    id="checkout-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="+380 99 123 45 67"
                    value={form.phone}
                    onChange={updateField('phone')}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'checkout-phone-error' : undefined}
                  />
                  {errors.phone && (
                    <small className="field__error" id="checkout-phone-error">
                      {errors.phone}
                    </small>
                  )}
                </label>
              </div>

              <fieldset className="delivery-choice">
                <legend>Спосіб отримання</legend>
                <div className="delivery-choice__options">
                  <label
                    className={`delivery-option ${
                      deliveryMethod === DELIVERY_METHODS.delivery ? 'is-active' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="delivery"
                      value={DELIVERY_METHODS.delivery}
                      checked={deliveryMethod === DELIVERY_METHODS.delivery}
                      onChange={() => handleDeliveryChange(DELIVERY_METHODS.delivery)}
                    />
                    <span className="delivery-option__icon" aria-hidden="true">
                      <IconTruck size={21} />
                    </span>
                    <span>
                      <strong>Доставка</strong>
                      <small>50 грн · по Луцьку</small>
                    </span>
                  </label>

                  <label
                    className={`delivery-option ${
                      deliveryMethod === DELIVERY_METHODS.pickup ? 'is-active' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="delivery"
                      value={DELIVERY_METHODS.pickup}
                      checked={deliveryMethod === DELIVERY_METHODS.pickup}
                      onChange={() => handleDeliveryChange(DELIVERY_METHODS.pickup)}
                    />
                    <span className="delivery-option__icon" aria-hidden="true">
                      <IconCheck size={21} />
                    </span>
                    <span>
                      <strong>Самовивіз</strong>
                      <small>вул. Заводська, 22-Б</small>
                    </span>
                  </label>
                </div>
              </fieldset>

              {deliveryMethod === DELIVERY_METHODS.delivery && (
                <label className="field">
                  <span>Адреса *</span>
                  <input
                    id="checkout-address"
                    name="address"
                    type="text"
                    autoComplete="street-address"
                    placeholder="вул. Заводська, 22-Б, кв. 1"
                    value={form.address}
                    onChange={updateField('address')}
                    aria-invalid={Boolean(errors.address)}
                    aria-describedby={errors.address ? 'checkout-address-error' : undefined}
                  />
                  {errors.address && (
                    <small className="field__error" id="checkout-address-error">
                      {errors.address}
                    </small>
                  )}
                </label>
              )}

              <label className="field">
                <span>
                  Коментар <em>необов’язково</em>
                </span>
                <textarea
                  id="checkout-comment"
                  name="comment"
                  rows="2"
                  placeholder="Наприклад: зателефонувати за 10 хвилин до прибуття"
                  value={form.comment}
                  onChange={updateField('comment')}
                />
              </label>
            </div>

            <aside className="checkout-summary" aria-label="Підсумок замовлення">
              <h3>Твоє замовлення</h3>
              <ul className="checkout-summary__items">
                {items.map(({ product, quantity }) => (
                  <li key={product.id}>
                    <span>
                      {quantity} × {product.name}
                      <small>{product.variant}</small>
                    </span>
                    <strong>{formatMoney(product.price * quantity)}</strong>
                  </li>
                ))}
              </ul>

              <dl className="checkout-summary__totals">
                <div>
                  <dt>Товари</dt>
                  <dd>{formatMoney(totals.subtotal)}</dd>
                </div>
                {totals.discountApplied && (
                  <div className="is-discount">
                    <dt>Знижка 10%</dt>
                    <dd>−{formatMoney(totals.discount)}</dd>
                  </div>
                )}
                <div>
                  <dt>Доставка</dt>
                  <dd>{formatMoney(totals.delivery)}</dd>
                </div>
                <div className="checkout-summary__total">
                  <dt>Разом</dt>
                  <dd>{formatMoney(totals.total)}</dd>
                </div>
              </dl>

              <button type="submit" className="button button--orange button--wide">
                Підтвердити замовлення
              </button>
              <p className="checkout-summary__note">
                Після підтвердження масив замовлення з’явиться в консолі браузера.
              </p>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
}
