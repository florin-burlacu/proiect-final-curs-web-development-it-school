import React from 'react';
import Container from 'react-bootstrap/Container';

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-dark">
      <Container>
        <p className="text-light text-center m-0 py-3">
          <span>© {year} - Date oferite de </span>
          <a href="https://dummyjson.com/" target="_blank"  rel="noreferrer" className="text-light d-inline">
            DummyJSON
          </a>
        </p>
      </Container>
    </footer>
  );
}

export default Footer;
