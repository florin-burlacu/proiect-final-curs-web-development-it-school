// Acțiuni folosite pentru modificarea listei de produse favorite.
export function addToFavorites(product) {
  return {
    type: 'ADD_TO_FAVORITES',
    payload: product,
  };
}

export function removeFromFavorites(productId) {
  return {
    type: 'REMOVE_FROM_FAVORITES',
    payload: productId,
  };
}
