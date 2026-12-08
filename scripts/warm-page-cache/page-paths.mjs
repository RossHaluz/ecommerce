/** Адреси сторінок товарів — та сама форма, що й productHref (тест звіряє), інакше прогрів не влучить у кеш переходу. */
export const productPagePaths = (products) => products.filter((product) => product.product_name).map((product) => `/product/${product.product_name}`);
