import { Link, useSearchParams } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Layout from '../components/Layout';
import ProductCardList from '../components/ProductCardList';
import Pagination from '../components/Pagination';
import {
  getCategoriesEndpoint,
  getProductsEndpoint,
} from '../api/endpoints';
import { useFetch } from '../utils/hooks/useFetch';
import { getPageFromQueryParams } from '../utils/getPageFromQueryParams';

function Home() {
  const [queryParams] = useSearchParams();
  const currentPage = getPageFromQueryParams(queryParams);
  // Încarcă independent lista paginată de produse și lista de categorii.
  const productPage = useFetch(getProductsEndpoint(currentPage));
  const categories = useFetch(getCategoriesEndpoint());
  const hasNextPage = productPage
    && productPage.skip + productPage.products.length < productPage.total;

  return (
    <Layout>
      <Container className="my-5">
        <h1>Descoperă produse</h1>
        {/* Secțiunea pentru afișarea categoriilor de produse */}
        <section id="categories" className="my-4">
          <h2>Categorii</h2>
          {!categories && <p>Se încarcă categoriile...</p>}
          {categories && (
            <div className="d-flex flex-wrap gap-2">
              {categories.map((category) => (
                <Link
                  className="btn btn-outline-primary"
                  key={category}
                  to={`/category/${encodeURIComponent(category)}`}
                >
                  {category.replace(/-/g, ' ')}
                </Link>
              ))}
            </div>
          )}
        </section>
        {/* Secțiunea pentru afișarea catalogului de produse */}
        <section className="my-5">
          <h2>Catalog</h2>
          {!productPage && <p>Se încarcă produsele...</p>}
          {productPage && <ProductCardList products={productPage.products} />}
          <Pagination
            currentPage={currentPage}
            baseUrl="/"
            hasNextPage={Boolean(hasNextPage)}
          />
        </section>
      </Container>
    </Layout>
  );
}

export default Home;
