import ProductCardList from '../components/ProductCardList';
import Pagination from '../components/Pagination';
import { useFetch } from '../utils/hooks/useFetch';

function SearchResults({ url, query, currentPage }) {
  // Încarcă pagina de rezultate pentru termenul de căutare.
  const productPage = useFetch(url);
  // Există o pagină următoare dacă mai sunt produse după cele afișate.
  const hasNextPage = productPage && (productPage.skip + productPage.products.length < productPage.total);

  return (
    <>
      {!productPage && <p>Se încarcă rezultatele...</p>}
      {productPage && (
        <>
          <p>{productPage.total} rezultate pentru „{query}”.</p>
          {productPage.products.length === 0 ? (
            <p>Nu există produse pe această pagină pentru termenul căutat.</p>
          ) : (
            <ProductCardList products={productPage.products} />
          )}
        </>
      )}
      {/* Păstrează termenul de căutare la schimbarea paginii. */}
      <Pagination
        currentPage={currentPage}
        baseUrl={`/search?q=${encodeURIComponent(query)}`}
        hasNextPage={hasNextPage}
      />
    </>
  );
}

export default SearchResults;
