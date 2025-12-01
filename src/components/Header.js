import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <h1 className="header__title">КиноСайт</h1>
      <nav>
        <Link to="/" className="header__link">Главная</Link>
      </nav>
    </header>
  );
};

export default Header;