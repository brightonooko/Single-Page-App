import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useAppContext } from '../AppContext';

function Navbar() {
  const { darkMode, toggleDarkMode, selectedServices } = useAppContext();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo" onClick={closeMenu}>
          <span className="logo-icon">B</span>
          <span>BrightWeb</span>
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end className="nav-link">
            Home
          </NavLink>
          <NavLink to="/about" className="nav-link">
            About
          </NavLink>
          <NavLink to="/services" className="nav-link">
            Services
          </NavLink>
          <NavLink to="/contact" className="nav-link">
            Contact
            {selectedServices.length > 0 && (
              <span className="nav-badge">{selectedServices.length}</span>
            )}
          </NavLink>
        </nav>

        <div className="nav-right">
          <button
            type="button"
            className="theme-btn"
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            <span>{darkMode ? 'Light' : 'Dark'}</span>
          </button>

          <button
            type="button"
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <nav className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <NavLink to="/" end className="nav-link" onClick={closeMenu}>
          Home
        </NavLink>
        <NavLink to="/about" className="nav-link" onClick={closeMenu}>
          About
        </NavLink>
        <NavLink to="/services" className="nav-link" onClick={closeMenu}>
          Services
        </NavLink>
        <NavLink to="/contact" className="nav-link" onClick={closeMenu}>
          Contact {selectedServices.length > 0 ? `(${selectedServices.length})` : ''}
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
