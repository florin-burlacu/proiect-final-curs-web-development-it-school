import { useContext } from 'react';
import { useParams } from 'react-router-dom';
import { Row, Col, Button, Container } from 'react-bootstrap';
import Layout from '../components/Layout';
import { getProductDetailsEndpoint } from '../api/endpoints';
import { getProduct } from '../api/adaptors';
import { useFetch } from '../utils/hooks/useFetch';
import { addToFavorites } from '../store/Favorites/actions';
import { FavoritesContext } from '../store/Favorites/context';
import './ProductDetails.css';

function ProductDetails() {
  const { productId } = useParams();
  const product = useFetch(getProductDetailsEndpoint(productId));
  const { favoritesState, favoritesDispatch } = useContext(FavoritesContext);
  // Dezactivează butonul când produsul curent este deja prezent în favorite.
  const isFavorite = product && favoritesState.products.some((item) => item.id === product.id);

  return (
    <Layout>
      <Container className="ProductDetails my-5">
        {!product && <p>Se încarcă detaliile produsului...</p>}
        {product && (
          <Row>
            <Col xs={12} md={4} lg={3}>
              {product.thumbnail && (
                <img src={product.thumbnail} alt={product.title} />
              )}
            </Col>
            <Col xs={12} md={8} lg={9}>
              <h1>{product.title}</h1>
              <p>{product.description}</p>
              <p><strong>Categorie:</strong> {product.category}</p>
              <p><strong>Preț:</strong> ${product.price}</p>
              <p><strong>Reducere:</strong> {product.discountPercentage}%</p>
              <p><strong>Rating:</strong> {product.rating}</p>
              <p><strong>Marcă:</strong> {product.brand}</p>
              <p><strong>Stoc:</strong> {product.stock}</p>
              <Button
                disabled={isFavorite}
                onClick={() => favoritesDispatch(addToFavorites(getProduct(product)))}
              >
                {isFavorite ? 'Adăugat la favorite' : 'Adaugă la favorite'}
              </Button>
            </Col>
          </Row>
        )}
      </Container>
    </Layout>
  );
}

export default ProductDetails;
