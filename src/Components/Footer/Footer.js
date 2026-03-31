import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* LOGO + DESCRIPTION */}
        <div className="footer-col">
          <Link to="/" className="footer-logo"> 
            ⚖️ <span><span className="gold-footer">ET</span>ENI</span>
          </Link>

          <p className="footer-text">
            Solidarité juridique communautaire. Permettre aux communautés africaines d'accéder à la justice grâce à la mutualisation.
          </p>
        </div>

        {/* PROJET */}
        <div className="footer-col ft-col">
          <h4>Le Projet</h4>
          <ul>
            <li><Link to="/comment-ca-marche">Comment ça marche</Link></li>
            <li><Link to="/offres">Nos Offres</Link></li>
            <li><Link to="/charte">Charte & Valeurs</Link></li>
            <li><Link to="/a-propos">À propos</Link></li>
          </ul>
        </div>

        {/* DOMAINES */}
        <div className="footer-col">
          <h4>Domaines</h4>
          <ul>
            <li>Droit Pénal</li>
            <li>Droit de la Famille</li>
            <li>Droit des Mineurs</li>
            <li>Droit du Travail</li>
          </ul>
        </div>

        {/* COMPTE */}
        <div className="footer-col ft-col">
          <h4>Compte</h4>
          <ul>
            <li><Link to="/login">Connexion</Link></li>
            <li><Link to="/signup">Inscription</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
          </ul>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>
          © 2026 ETENI. Tous droits réservés.
        </p>
      </div>

    </footer>
  );
}