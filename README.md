# Proiect final curs – IT School

- **Autor:** Florin Burlacu
- **Curs:** Web Development
- **Proiect:** Catalog produse

Aplicație web React pentru explorarea unui catalog de produse și gestionarea unei liste de produse favorite.

Proiectul este realizat cu Create React App și folosește React Bootstrap pentru interfață. Datele despre produse sunt preluate în timp real de la API-ul public [DummyJSON](https://dummyjson.com).

## Funcționalități

- afișarea produselor într-un catalog paginat;
- navigarea produselor pe categorii;
- căutarea produselor după un termen introdus;
- vizualizarea detaliilor unui produs;
- adăugarea și eliminarea produselor din lista de favorite;
- afișarea numărului de produse favorite în navigație;
- pagină pentru ruta inexistentă.

## Tehnologii utilizate

- React 19
- React Router DOM 6
- React Bootstrap și Bootstrap 5
- Context API și `useReducer` pentru produsele favorite
- DummyJSON API

## Structura proiectului

- `public/` - resursele statice și pagina HTML de bază;
- `src/components/` - componente reutilizabile, cum ar fi layout-ul, header-ul, cardurile și paginarea;
- `src/pages/` - paginile aplicației;
- `src/api/` - adresele endpointurilor și adaptatorii pentru răspunsurile API;
- `src/store/Favorites/` - starea globală pentru produsele favorite;
- `src/utils/` - hook-uri și funcții utilitare;

## Instalare și rulare

Este necesar Node.js și npm.

Instalează dependențele:

```bash
npm install
```

Pornește aplicația în modul de dezvoltare:

```bash
npm start
```

Aplicatia este disponibilă, în mod uzual, la `http://localhost:3000`.

## Comenzi utile

Construiește versiunea de producție:

```bash
npm run build
```
