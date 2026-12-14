// Formatează obiectul primit de la API pentru datele păstrate în lista de favorite.
export function getProduct(product) {
  return {
    id: product.id,
    title: product.title,
    thumbnail: product.thumbnail,
    description: product.description,
    category: product.category,
    price: product.price,
    rating: product.rating,
    brand: product.brand,
    stock: product.stock,
    discountPercentage: product.discountPercentage,
  };
}
