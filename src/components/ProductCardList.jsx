import React from 'react';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import ProductCard from './ProductCard';

function ProductCardList({ products, canRemoveFromFavorites = false }) {
  // Grupează cardurile într-un grid responsive Bootstrap.
  return (
    <Row>
      {products.map((product) => (
        <Col xs={12} md={6} lg={4} className="mb-4" key={product.id}>
          <ProductCard product={product} canRemoveFromFavorites={canRemoveFromFavorites} />
        </Col>
      ))}
    </Row>
  );
}

export default ProductCardList;
