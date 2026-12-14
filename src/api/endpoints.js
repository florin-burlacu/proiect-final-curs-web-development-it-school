const API_URL = 'https://dummyjson.com';
// Numărul de produse returnate pe o pagină este utilizat în toate endpointurile paginabile.
export const PRODUCTS_PER_PAGE = 3;

// Calculează parametrii de paginare pentru pagina cerută.
function getPaginationParams(page) {
  const currentPage = page ? page : 1;
  const skip = (currentPage - 1) * PRODUCTS_PER_PAGE;
  return `limit=${PRODUCTS_PER_PAGE}&skip=${skip}`;
}

// Construiește URL-ul pentru lista paginată de produse.
export function getProductsEndpoint(page = 1) {
  return `${API_URL}/products?${getPaginationParams(page)}`;
}

// Construiește URL-ul pentru căutarea paginată a produselor după termen.
export function getSearchProductsEndpoint(query, page = 1) {
  return `${API_URL}/products/search?q=${encodeURIComponent(query)}&${getPaginationParams(page)}`;
}

// Construiește URL-ul pentru lista categoriilor de produse.
export function getCategoriesEndpoint() {
  return `${API_URL}/products/category-list`;
}

// Construiește URL-ul pentru produsele paginate din categoria indicată.
export function getCategoryProductsEndpoint(category, page = 1) {
  return `${API_URL}/products/category/${encodeURIComponent(category)}?${getPaginationParams(page)}`;
}

// Construiește URL-ul pentru detaliile produsului cu ID-ul indicat.
export function getProductDetailsEndpoint(productId) {
  return `${API_URL}/products/${encodeURIComponent(productId)}`;
}
