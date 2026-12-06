import { useCart } from '../context/CartContext';
import { formatMoney } from '../utils/cart';
import { IconCheck } from './Icons';

export function ProductCard({ product, onOpenCart }) {
  const { addItem, quantityOf } = useCart();
  const quantity = quantityOf(product.id);
  const inCart = quantity > 0;
  const [firstWord, ...restWords] = product.name.split(' ');

  const handleClick = () => {
    if (inCart) {
      onOpenCart();
      return;
    }
    addItem(product);
  };

  return (
    <article className={`product-card ${inCart ? 'is-in-cart' : ''}`}>
      <div className="product-card__media">
        <picture>
          {product.mobileImage && (
            <source media="(max-width: 640px)" srcSet={product.mobileImage} />
          )}
          <img
            src={product.image}
            alt={`${product.name} — ${product.variant}, ${product.weight} г`}
            width="438"
            height="438"
            loading="lazy"
            decoding="async"
          />
        </picture>
      </div>

      <div className="product-card__body">
        <h3 className="product-card__title">
          <span>{firstWord}</span>
          <span>{restWords.join(' ')}</span>
        </h3>

        <span className="product-card__old">{formatMoney(product.oldPrice)}</span>
        <span className="product-card__price">{formatMoney(product.price)}</span>

        <button
          type="button"
          className={`product-card__button ${inCart ? 'is-in-cart' : ''}`}
          onClick={handleClick}
          aria-label={
            inCart
              ? `${product.name}, ${product.variant}: у кошику ${quantity} шт. Перейти до кошика`
              : `Додати ${product.name}, ${product.variant} за ${formatMoney(product.price)} в кошик`
          }
        >
          {inCart ? (
            <>
              <IconCheck size={15} />
              <span>
                В кошику {quantity} шт за {formatMoney(product.price * quantity)}
              </span>
            </>
          ) : (
            <span>Добавити в кошик</span>
          )}
        </button>
      </div>
    </article>
  );
}
