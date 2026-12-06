export const PRODUCT_IMAGE = '/images/product-figma.webp';
export const PRODUCT_IMAGE_MOBILE = '/images/product-figma-mobile.webp';

const baseProduct = {
  name: 'Yumbox 21 сет',
  weight: 500,
  price: 799,
  oldPrice: 1500,
  image: PRODUCT_IMAGE,
  mobileImage: PRODUCT_IMAGE_MOBILE,
};

export const products = [
  {
    ...baseProduct,
    id: 'set-21-classic',
    variant: 'класичний',
    description: '21 міні-тарт: чорниця, полуниця, солона карамель і горішки.',
  },
  {
    ...baseProduct,
    id: 'set-21-super',
    variant: 'суперзасипаний',
    description: 'Найщедріша версія класичного сету — з подвійною порцією начинки.',
  },
  {
    ...baseProduct,
    id: 'set-21-strawberry',
    variant: 'з полуницею',
    description: 'Соковита полуниця, ніжний крем і хрустка тартна основа.',
  },
  {
    ...baseProduct,
    id: 'set-21-blueberry',
    variant: 'з чорницею',
    description: 'Чорниця, вершковий мус і карамельний прошарок.',
  },
  {
    ...baseProduct,
    id: 'set-21-caramel',
    variant: 'солона карамель',
    description: 'Баланс солодкого й солоного: карамель, горішки та крем.',
  },
  {
    ...baseProduct,
    id: 'set-21-nuts',
    variant: 'з горішками',
    description: 'Обсмажені горішки, карамель і ванільний крем у кожній тарті.',
  },
  {
    ...baseProduct,
    id: 'set-21-fruit',
    variant: 'фруктовий',
    description: 'Сезонні фрукти, легкий крем і ягоди — свіжий сет до кави.',
  },
  {
    ...baseProduct,
    id: 'set-21-assorted',
    variant: 'асорті',
    description: 'Усі смаки Yumbox 21 в одній коробці — ідеально для компанії.',
  },
];

const heroPoster = {
  id: 'hero-set-21',
  name: 'Yumbox 21 сет',
  variant: 'суперзасипаний суперсет',
  description: '21 міні-тарт із чорницею, полуницею, карамеллю та горішками.',
  label: 'СЕТ 21',
  weight: 500,
  price: 934,
  oldPrice: 1500,
  image: '/images/product-figma.webp',
  fullArt: true,
  desktopImage: '/images/hero-figma-desktop.webp',
  mobileImage: '/images/hero-figma-mobile.webp',
};

// The Figma hero has three identical dots/posters; keep three Swiper slides.
export const heroSets = [heroPoster, { ...heroPoster }, { ...heroPoster }];

export function findProduct(productId) {
  return [...products, ...heroSets].find((product) => product.id === productId);
}
