import { IconMinus, IconPlus } from './Icons';

export function QuantityControl({ quantity, onDecrement, onIncrement, label }) {
  return (
    <div className="quantity" role="group" aria-label={`Кількість: ${label}`}>
      <button
        type="button"
        className="quantity__button"
        onClick={onDecrement}
        disabled={quantity <= 1}
        aria-label={`Зменшити кількість: ${label}`}
      >
        <IconMinus size={14} />
      </button>
      <output className="quantity__value" aria-live="polite" aria-label={`${quantity} шт.`}>
        {quantity}
      </output>
      <button
        type="button"
        className="quantity__button"
        onClick={onIncrement}
        disabled={quantity >= 99}
        aria-label={`Збільшити кількість: ${label}`}
      >
        <IconPlus size={14} />
      </button>
    </div>
  );
}
