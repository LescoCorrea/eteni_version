import React from 'react'
import { Link } from "react-router-dom";
import Navbar from '../../Components/Navbar/Navbar'
import './Accueil.css'

export default function Accueil() {
  return (
    <>
      <Navbar />

      <section className="hero">
        
        <div className="hero-bg"></div>
        <div className="hero-overlay"></div>

        <div className="hero-content">

          <h1 className="hero-title">
            Votre Expert <br />
            <span className="gold-hero">Juridique</span> <br />
            en Toute Confiance
          </h1>

          <p className="hero-description">
           otre réseau d'avocats accompagne les communautés africaines dans toutes leurs démarches juridiques — droit pénal,
            famille, mineurs et travail — grâce à un système de mutualisation solidaire et une rémunération forfaitaire.
          </p>

          <div className="hero-buttons">
            <Link to="/avocats" className="btn-primary">
              <span className='ic-users'><i class="ri-group-line"></i></span> Découvrir les offres
            </Link>

            <a href="#services" className="btn-secondary">
              Comment ça marche →
            </a>
          </div>

          <div className="hero-stats">
            
            <div className="stat">
              <p className="stat-number">850<span className='nb-cont'>+</span></p>
              <p className="stat-label">Membres actifs</p>
            </div>

            <div className="stat stat1">
              <p className="stat-number">4</p>
              <p className="stat-label">Domaines de droit</p>
            </div>

            <div className="stat">
              <p className="stat-number">98<span className='nb-cont'>%</span></p>
              <p className="stat-label">Clients satisfaits</p>
            </div>

          </div>

        </div>
      </section>
    </>
  )
}