import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Layout from '../components/Layout';
import Row from 'react-bootstrap/Row';

function About() {
  return (
    <Layout>
      <Container className="my-5">
        <h1 className="mb-4">Info proiect</h1>
        <Card className="bg-secondary border-0 shadow-sm mx-auto mb-4 text-primary text-start" style={{ maxWidth: '56rem' }}>
          <Card.Body className="p-4">
            <Card.Title as="h2" className="text-center mb-4">
              Proiect final curs – IT School
            </Card.Title>
            <dl className="row mb-0">
              <dt className="col-sm-4">Autor</dt>
              <dd className="col-sm-8">Florin Burlacu</dd>
              <dt className="col-sm-4">Curs</dt>
              <dd className="col-sm-8">Web Development</dd>
              <dt className="col-sm-4">Proiect</dt>
              <dd className="col-sm-8 mb-0">Catalog produse</dd>
            </dl>
          </Card.Body>
        </Card>
        <Card className="bg-secondary border-0 shadow-sm mx-auto mb-4 text-primary text-start" style={{ maxWidth: '56rem' }}>
          <Card.Body className="p-4">
            <Card.Title as="h2">Despre aplicație</Card.Title>
            <p>
              Aplicație web React pentru explorarea unui catalog de produse și
              gestionarea unei liste de produse favorite.
            </p>
            <p className="mb-0">
              Proiectul este realizat cu Create React App și folosește React
              Bootstrap pentru interfață. Datele despre produse sunt preluate
              în timp real de la API-ul public{' '}
              <a
                href="https://dummyjson.com"
                target="_blank"
                rel="noreferrer"
                className="d-inline"
              >
                DummyJSON
              </a>
              .
            </p>
          </Card.Body>
        </Card>
        <Row className="g-4 mx-auto mb-4 text-start" style={{ maxWidth: '56rem' }}>
          <Col md={6}>
            <Card className="h-100 bg-secondary border-0 shadow-sm text-primary">
              <Card.Body className="p-4">
                <Card.Title as="h2">Funcționalități</Card.Title>
                <ul className="mb-0 ps-3" style={{ listStyleType: 'disc' }}>
                  <li>Afișarea produselor într-un catalog paginat</li>
                  <li>Navigarea produselor pe categorii</li>
                  <li>Căutarea produselor după un termen introdus</li>
                  <li>Vizualizarea detaliilor unui produs</li>
                  <li>Adăugarea și eliminarea produselor din lista de favorite</li>
                  <li>Afișarea numărului de favorite în navigație</li>
                  <li>Pagină pentru ruta inexistentă</li>
                </ul>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6}>
            <Card className="h-100 bg-secondary border-0 shadow-sm text-primary">
              <Card.Body className="p-4">
                <Card.Title as="h2">Tehnologii utilizate</Card.Title>
                <ul className="mb-0 ps-3" style={{ listStyleType: 'disc' }}>
                  <li>React 19</li>
                  <li>React Router DOM 6</li>
                  <li>React Bootstrap și Bootstrap 5</li>
                  <li>Context API și useReducer pentru favorite</li>
                  <li>DummyJSON API</li>
                </ul>
              </Card.Body>
            </Card>
          </Col>
        </Row>
        <Card className="bg-secondary border-0 shadow-sm mx-auto mb-4 text-primary text-start" style={{ maxWidth: '56rem' }}>
          <Card.Body className="p-4">
            <Card.Title as="h2">Structura proiectului</Card.Title>
            <ul className="mb-0 ps-3" style={{ listStyleType: 'disc' }}>
              <li><code>public/</code> - resurse statice și pagina HTML de bază</li>
              <li><code>src/components/</code> - componente reutilizabile</li>
              <li><code>src/pages/</code> - paginile aplicației</li>
              <li><code>src/api/</code> - endpointuri și adaptatori pentru API</li>
              <li><code>src/store/Favorites/</code> - starea globală pentru favorite</li>
              <li><code>src/utils/</code> - hook-uri și funcții utilitare</li>
            </ul>
          </Card.Body>
        </Card>
        <Card className="bg-secondary border-0 shadow-sm mx-auto text-primary text-start" style={{ maxWidth: '56rem' }}>
          <Card.Body className="p-4">
            <Card.Title as="h2">Instalare și rulare</Card.Title>
            <p>Este necesar Node.js și npm.</p>
            <ol>
              <li>Instalează dependențele: <code>npm install</code></li>
              <li>Pornește aplicația: <code>npm start</code></li>
            </ol>
            <p>
              Aplicația este disponibilă, în mod uzual, la{' '}
              <code>http://localhost:3000</code>.
            </p>
            <p className="mb-0">
              Pentru a construi versiunea de producție, rulează{' '}
              <code>npm run build</code>.
            </p>
          </Card.Body>
        </Card>
      </Container>
    </Layout>
  );
}

export default About;
