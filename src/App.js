import Page404 from './pages/Page404';
import Home from './pages/Home';
import About from './pages/About';
import Favorites from './pages/Favorites';
import Search from './pages/Search';
import CategoryProducts from './pages/CategoryProducts';
import ProductDetails from './pages/ProductDetails';
import { useReducer } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
// State management-ul global al produselor favorite este furnizat tuturor paginilor prin FavoritesContext.
import { FavoritesContext } from './store/Favorites/context';
import { initialState, favoritesReducer } from './store/Favorites/reducer';

// Definește maparea dintre adresele aplicației și paginile React afișate.
const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
    errorElement: <Page404 />,
  },
  {
    path: '/about',
    element: <About />,
  },
  {
    path: '/favorites',
    element: <Favorites />,
  },
  {
    path: '/search',
    element: <Search />,
  },
  {
    path: '/category/:categoryId',
    element: <CategoryProducts />,
  },
  {
    path: '/product/:productId',
    element: <ProductDetails />,
  },
]);
function App() {
  // Folosim useReducer pentru a gestiona starea produselor favorite.
  // favoritesReducer - – funcția care stabilește cum se modifică starea.
  // initialState - starea inițială a produselor favorite.
  // favoritesState - starea curentă a produselor favorite.
  // favoritesDispatch - funcția folosită pentru a modifica starea produselor favorite.
  
  const [favoritesState, favoritesDispatch] = useReducer(
    favoritesReducer,
    initialState
  );
  // Cream obiectul ce va fi pasat ca valoare contextului.
  const favoritesContextValue = {
    favoritesState,
    favoritesDispatch,
  };
  return (
    <div className="App">
      {/* Pasam state-ul global si dispatch-ul catre intreaga aplicatie. */}
      <FavoritesContext.Provider value={favoritesContextValue}>
        {/* Adaugam providerul de rutare */}
        <RouterProvider router={router} />
      </FavoritesContext.Provider>
    </div>
  );
}

export default App;
