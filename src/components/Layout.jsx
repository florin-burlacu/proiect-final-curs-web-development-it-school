import React from 'react';
import Header from './Header';
import Footer from './Footer';
import './Layout.css';

function Layout(props) {
  return (
    <div className="Layout">
      <Header />
      {/* Intre header si footer afisam copiii primiti de componenta Layout. */}
      <main>{props.children}</main>
      <Footer />
    </div>
  );
}

export default Layout;
