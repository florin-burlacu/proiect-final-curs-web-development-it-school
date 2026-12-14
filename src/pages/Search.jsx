import { useSearchParams } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Layout from '../components/Layout';
import SearchResults from './SearchResults';
import { getSearchProductsEndpoint } from '../api/endpoints';
import { getPageFromQueryParams } from '../utils/getPageFromQueryParams';

function Search() {
  const [queryParams, setQueryParams] = useSearchParams();
  const query = (queryParams.get('q') || '').trim();
  const currentPage = getPageFromQueryParams(queryParams);

  // Un URL de căutare este creat doar atunci când utilizatorul a introdus un termen.
  const url = query ? getSearchProductsEndpoint(query, currentPage) : null;

  function handleSearch(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const term = formData.get('q').trim();
    setQueryParams(term ? { q: term } : {});
  }

  return (
    <Layout>
      <Container className="my-5">
        <h1 className="mb-4">Caută produse</h1>
        <Form onSubmit={handleSearch} className="mb-4">
          <Form.Group controlId="product-search" className="mb-3">
            <Form.Label>Termen de căutare</Form.Label>
            <Form.Control
              key={query}
              name="q"
              type="search"
              defaultValue={query}
              placeholder="De exemplu: phone"
            />
          </Form.Group>
          <Button type="submit">Caută</Button>
        </Form>
        {!query && <p>Introdu un termen pentru a căuta printre produse.</p>}
        {url && (
          <SearchResults
            key={url}
            url={url}
            query={query}
            currentPage={currentPage}
          />
        )}
      </Container>
    </Layout>
  );
}

export default Search;
