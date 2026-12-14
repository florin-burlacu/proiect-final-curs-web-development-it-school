import BootstrapPagination from 'react-bootstrap/Pagination';
import { useNavigate } from 'react-router-dom';
import './Pagination.css';

function Pagination({ currentPage, baseUrl, hasNextPage }) {
  // Folosește '&' pentru pagini care conțin deja filtre și '?' pentru pagini simple.
  const separator = baseUrl.includes('?') ? '&' : '?';
  let navigate = useNavigate();

  // Navighează la pagina indicată și derulează lin la începutul paginii.
  function handleNavigatePage(page) {
    navigate(`${baseUrl}${separator}page=${page}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  return (
    <div className="d-flex justify-content-center">
      <BootstrapPagination className="Pagination">
      {/* Adauga butonul pentru pagina anterioară dacă există */}
        {currentPage > 1 && (
          <BootstrapPagination.Item 
            key={`page-${currentPage - 1}`}
            onClick={() => handleNavigatePage(currentPage - 1)}>Anterioară</BootstrapPagination.Item>
        )}
        {/* Adauga butonul pentru pagina curentă */}
        <BootstrapPagination.Item key={`page-${currentPage}`} active>{currentPage}</BootstrapPagination.Item>
        {/* Adauga butonul pentru pagina următoare dacă există */}
        {hasNextPage && (
          <BootstrapPagination.Item 
            key={`page-${currentPage + 1}`}
            onClick={() => handleNavigatePage(currentPage + 1)}>Următoarea</BootstrapPagination.Item>
        )}
      </BootstrapPagination>
    </div>
  );
}

export default Pagination;
