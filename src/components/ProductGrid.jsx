import { ProductCard } from './ProductCard';

export function ProductGrid({ products, onOpenCart }) {
  return (
    <section className="catalog" id="catalog" aria-labelledby="catalog-title">
      <div className="container">
        <h2 className="catalog__title" id="catalog-title">
          Найчастіше замовляють
        </h2>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onOpenCart={onOpenCart} />
          ))}
        </div>
      </div>
    </section>
  );
}
