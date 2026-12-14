import { useParams, useSearchParams } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Layout from '../components/Layout';
import ProductCardList from '../components/ProductCardList';
import Pagination from '../components/Pagination';
import { getCategoryProductsEndpoint } from '../api/endpoints';
import { useFetch } from '../utils/hooks/useFetch';
import { getPageFromQueryParams } from '../utils/getPageFromQueryParams';

function CategoryProducts() {
  const { categoryId } = useParams();
  const [queryParams] = useSearchParams();
  const currentPage = getPageFromQueryParams(queryParams);

  const productPage = useFetch(getCategoryProductsEndpoint(categoryId, currentPage));
  // Paginarea este activată până când produsul de început al următoarei pagini depășește totalul.
  const hasNextPage = productPage && productPage.skip + productPage.products.length < productPage.total;
  const categoryTitle = categoryId.replace(/-/g, ' ');

  return (
    <Layout>
      <Container className="my-5">
        <h1 className="mb-4 text-capitalize">{categoryTitle}</h1>
        {!productPage && <p>Se încarcă produsele...</p>}
        {productPage && productPage.products.length === 0 && (
          <p>Nu există produse în această categorie.</p>
        )}
        {productPage && <ProductCardList products={productPage.products} />}
        <Pagination
          currentPage={currentPage}
          baseUrl={`/category/${encodeURIComponent(categoryId)}`}
          hasNextPage={Boolean(hasNextPage)}
        />
      </Container>
    </Layout>
  );
}

export default CategoryProducts;
