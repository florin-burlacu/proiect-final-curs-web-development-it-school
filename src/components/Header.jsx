import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import Container from 'react-bootstrap/Container';
import { FavoritesContext } from '../store/Favorites/context';

function Header() {
  const [isDisplayed, setIsDisplayed] = useState(false);
  const { favoritesState } = useContext(FavoritesContext);
  // Contorul reflectă numărul curent de produse din lista globală de favorite.
  const favoriteCount = favoritesState.products.length;

  function handleMenuClick() {
    setIsDisplayed((prevIsDisplayed) => !prevIsDisplayed);
  }

  let dropdownMenuClasses = 'custom-dropdown-menu';
  if (isDisplayed) {
    dropdownMenuClasses += ' display-mobile-menu';
  }

  return (
    <header className="Header">
      <nav className="nav bg-primary w-100">
        <Container className="d-flex justify-content-between align-items-center">
          <Link to="/" className="brand-link p-3">
            <span className="brand-prefix">Cursant</span>
            <span className="brand-name">Florin Burlacu</span>
          </Link>
          <div className="menu-icon-container">
            <span
              onClick={handleMenuClick}
              className="material-icons menu-icon text-light"
            >
              {' '}
              menu{' '}
            </span>
            <ul className={dropdownMenuClasses}>
              <li className={isDisplayed ? 'container' : null}>
                <Link to="/" className="p-3 text-uppercase text-light">
                  Produse
                </Link>
              </li>
              <li className={isDisplayed ? 'container' : null}>
                <Link
                  to="/search"
                  className="p-3 text-uppercase text-light"
                >
                  Căutare
                </Link>
              </li>
              <li className={isDisplayed ? 'container' : null}>
                <Link
                  to="/favorites"
                  className="p-3 text-uppercase text-light"
                >
                  <span className="badge bg-light text-primary me-2" aria-hidden="true">
                    {favoriteCount}
                  </span>
                  Favorite
                </Link>
              </li>
              <li className={isDisplayed ? 'container' : null}>
                <Link
                  to="/about"
                  className="p-3 text-uppercase text-light"
                >
                  Info
                </Link>
              </li>
            </ul>
          </div>
        </Container>
      </nav>
    </header>
  );
}

export default Header;
