import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="container">
        
        {/* Logo */}
        <Link to="/" className="logo">
          ⚖️ <span><span className="gold-logo">ET</span>ENI</span>
        </Link>

        {/* Desktop nav */}
        <div className="nav-links">
          <Link to="/" className={location.pathname === "/" ? "active" : ""}>
            Accueil
          </Link>

          <Link to="/offres" className={location.pathname === "/offres" ? "active" : ""}>
            Offres 
          </Link>

          <Link to="/comment-ca-marche" className={location.pathname === "/comment-ca-marche" ? "active" : ""}>
            Comment ça marche 
          </Link>

          <Link to="/charte" className={location.pathname === "/charte" ? "active" : ""}>
            CHARTE & VALEURS
          </Link>

          <Link to="/faq" className={location.pathname === "/faq" ? "active" : ""}>
            FAQ
          </Link>

          <Link to="/a-propos" className={location.pathname === "/a-propos" ? "active" : ""}>
            À propos
          </Link>

          <Link to="/contact" className={location.pathname === "/contact" ? "active" : ""}>
            Contact
          </Link>
        </div>

        {/* Auth */}
        <div className="auth-buttons">
          <Link to="/connexion" className="login">
            Connexion
          </Link>
          <Link to="/inscription" className="signup">
            Inscription
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="menu-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="mobile-menu">
          <Link to="/" onClick={() => setMobileOpen(false)} className={location.pathname === "/" ? "active" : ""}>
            Accueil
          </Link>

          <Link to="/avocats" onClick={() => setMobileOpen(false)} className={location.pathname === "/avocats" ? "active" : ""}>
            Trouver un Avocat
          </Link>

          <Link to="/comment-ca-marche" onClick={() => setMobileOpen(false)} className={location.pathname === "/comment-ca-marche" ? "active" : ""}>
            Comment ça marche
          </Link>

          <Link to="/faq" onClick={() => setMobileOpen(false)} className={location.pathname === "/faq" ? "active" : ""}>
            FAQ
          </Link>

          <Link to="/a-propos" onClick={() => setMobileOpen(false)} className={location.pathname === "/a-propos" ? "active" : ""}>
            À propos
          </Link>

          <Link to="/contact" onClick={() => setMobileOpen(false)} className={location.pathname === "/contact" ? "active" : ""}>
            Contact
          </Link>

          <div className="mobile-auth">
            <Link to="/login">Connexion</Link>
            <Link to="/signup" className="signup">
              Inscription
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;