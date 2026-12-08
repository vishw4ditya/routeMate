import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

export function Layout({ children, showHeader = true, bgClass = 'bg-ice' }) {
  return (
    <div className={`page-shell ${bgClass}`}>
      {showHeader && <Header variant="solid" />}
      <main className="page-main">{children}</main>
      <Footer />
    </div>
  );
}
