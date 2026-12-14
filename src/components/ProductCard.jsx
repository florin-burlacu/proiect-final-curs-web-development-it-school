import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { removeFromFavorites } from '../store/Favorites/actions';
import { FavoritesContext } from '../store/Favorites/context';

function ProductCard({ product, canRemoveFromFavorites }) {
  const { favoritesDispatch } = useContext(FavoritesContext);

  // Cardul afișează produsul; eliminarea este disponibilă numai în pagina Favorite.
  return (
    <Card className="h-100 d-flex flex-column">
      <Link to={`/product/${product.id}`} className="text-dark">
        {product.thumbnail && <Card.Img variant="top" src={product.thumbnail} alt="" />}
        <Card.Body>
          <Card.Title>{product.title}</Card.Title>
          <Card.Text>{product.description}</Card.Text>
          {product.price != null && <Card.Text><strong>Preț:</strong> ${product.price}</Card.Text>}
          {product.category && (
            <Card.Text className="text-capitalize">
              <strong>Categorie:</strong> {product.category.replace(/-/g, ' ')}
            </Card.Text>
          )}
        </Card.Body>
      </Link>
      {canRemoveFromFavorites && (
        <Button
          variant="light"
          className="mt-auto align-self-end"
          onClick={() => favoritesDispatch(removeFromFavorites(product.id))}
        >
          Elimină din favorite
        </Button>
      )}
    </Card>
  );
}

export default ProductCard;
