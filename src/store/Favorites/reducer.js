export const initialState = {
  products: [],
};

export function favoritesReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_FAVORITES':
      // Nu se adaugă același produs de două ori.
      if (state.products.some((product) => product.id === action.payload.id)) {
        return state;
      }
      return { products: [action.payload, ...state.products] };
    case 'REMOVE_FROM_FAVORITES':
      return {
        products: state.products.filter((product) => product.id !== action.payload),
      };
    default:
      return state;
  }
}
