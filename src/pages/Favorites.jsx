import Container from 'react-bootstrap/Container';
import Layout from '../components/Layout';
import ProductCardList from '../components/ProductCardList';
import { FavoritesContext } from '../store/Favorites/context';
import { useContext } from 'react';

function Favorites() {
  const { favoritesState } = useContext(FavoritesContext);
  const { products } = favoritesState;

  // Afișează o stare goală sau lista completă cu opțiunea de eliminare.
  return (
    <Layout>
      <Container className="my-5">
        <h1 className="mb-5">Produsele tale favorite</h1>
        {products.length === 0 ? (
          <p>Momentan nu ai niciun produs favorit.</p>
        ) : (
          <ProductCardList products={products} canRemoveFromFavorites />
        )}
      </Container>
    </Layout>
  );
}

export default Favorites;
