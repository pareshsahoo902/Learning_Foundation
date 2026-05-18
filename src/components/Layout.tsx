import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { allAlgorithms } from '../data/algorithms';
import { Menu, X, Cpu } from 'lucide-react';

const Layout = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background text-text flex flex-col font-sans">
      <header className="border-b border-surface/50 bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2 group">
              <Cpu className="w-8 h-8 text-primary group-hover:glow transition-all duration-300" />
              <span className="font-bold text-xl tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                ALGO UNIVERSE
              </span>
            </Link>

            <nav className="hidden md:flex space-x-8">
              {allAlgorithms.map((algo) => (
                <Link
                  key={algo.id}
                  to={`/algorithm/${algo.id}`}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    location.pathname === `/algorithm/${algo.id}`
                      ? 'text-primary glow'
                      : 'text-muted'
                  }`}
                >
                  {algo.name}
                </Link>
              ))}
            </nav>

            <button
              className="md:hidden text-muted hover:text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-surface border-b border-surface/50">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {allAlgorithms.map((algo) => (
                <Link
                  key={algo.id}
                  to={`/algorithm/${algo.id}`}
                  className="block px-3 py-2 rounded-md text-base font-medium text-muted hover:text-white hover:bg-surface/80"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {algo.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 w-full h-full">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
