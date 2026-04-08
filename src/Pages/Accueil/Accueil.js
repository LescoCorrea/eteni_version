import React from 'react'
import { Link } from "react-router-dom";
import Navbar from '../../Components/Navbar/Navbar'
import './Accueil.css'
import Footer from '../../Components/Footer/Footer';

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
           Notre réseau d'avocats accompagne les communautés africaines dans toutes leurs démarches juridiques — droit pénal,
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

      <section id="services" className="services">

        <h6 className='sb-service'>Domaines Couverts</h6>

        <h2 className="services-title">
          <span className='ch-title'>4</span> Domaines de <span className="gold7">Compétence</span>
        </h2>

        <p className="services-subtitle">
          Le cabinet d'avocats intervient dans quatre domaines clés pour couvrir les besoins juridiques les plus <br /> courants des membres de la communauté.
        </p>

        <div className="services-grid">

          <div className="service-card">
            <div className="service-icon">
              <i className="ri-scales-3-line"></i>
            </div>
            <h3>Droit Pénal</h3>
            <p>Défense pénale, assistance en garde à vue, constitution de partie civile, infractions financières.
               Le cabinet assure le suivi jusqu'au terme de la procédure, sans limite de durée.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <i className="ri-user-heart-line"></i>
            </div>
            <h3>Droit de la Famille</h3>
            <p>Divorce, garde d'enfants, succession, adoption et médiation familiale.
               Un accompagnement humain et confidentiel pour chaque situation familiale.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <i className="ri-parent-line"></i>
            </div>
            <h3>Droit des Mineurs</h3>
            <p>Protection de l'enfance, assistance éducative, procédures devant le juge des enfants.
               Les droits des plus jeunes sont défendus avec la plus grande attention.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <i className="ri-briefcase-4-line"></i>
            </div>
            <h3>Droit du Travail</h3>
            <p>Licenciement, harcèlement, contrats de travail, contentieux prud'homal.
               Défense des salariés comme des entreprises sur l'ensemble du territoire national.</p>
          </div>

        </div>

      </section>

      <section className="how">

        <div className="how-header">
          <p className="sb-service">Le Dispositif</p>

          <h2 className="services-title">
            Comment ça <span className="gold7">Marche</span>
          </h2>

          <p className="services-subtitle">
            Un système solidaire basé sur la mutualisation des ressources des associations pour financer un<br /> accompagnement juridique professionnel.
          </p>
        </div>

        <div className="how-grid">

          {/* STEP 1 */}
          <div className="how-card">
            <div className="how-icon">
              <span className='ic-gr'><i class="ri-group-line"></i></span>
              <span className="step-number">01</span>
            </div>
            <h3>Votre association adhère</h3>
            <p>
              Les associations de village rejoignent le réseau et cotisent proportionnellement au nombre de leurs adhérents.
            </p>
          </div>

          {/* STEP 2 */}
          <div className="how-card">
            <div className="how-icon">
              <span className='ic-gr'><i class="ri-community-line"></i></span>
              <span className="step-number">02</span>
            </div>
            <h3>La structure intermédiaire gère</h3>
            <p>
              Une association de gestion centralise les cotisations et assure la relation avec le cabinet d'avocats.
            </p>
          </div>

          {/* STEP 3 */}
          <div className="how-card">
            <div className="how-icon">
              <span className='ic-gr'><i className="ri-scales-3-line"></i></span>
              <span className="step-number">03</span>
            </div>
            <h3>Le cabinet d'avocats intervient</h3>
            <p>
              Votre dossier est pris en charge jusqu'à son terme, dans le respect du secret professionnel.
            </p>
          </div>

          {/* STEP 4 */}
          <div className="how-card">
            <div className="how-icon">
              <span className='ic-gr'><i class="ri-award-fill"></i></span>
              <span className="step-number">04</span>
            </div>
            <h3>Suivi sans limite de durée</h3>
            <p>
              Le cabinet s'engage à suivre le dossier jusqu'à sa résolution complète.
            </p>
          </div>

        </div>

      </section>

      <section className="trust">

        <div className="trust-header">
          <p className="sb-service">Nos Engagements</p>

          <h2 className="services-title">
            <span className='la'>La</span> <span className="gold7">Confiance</span> <span className='la'>Avant Tout</span>
          </h2>

          <p className="la-des">
            Un cadre juridique rigoureux, une transparence totale et un engagement sans faille pour chaque <br/> membre de la communauté.
          </p>
        </div>

        <div className="trust-grid">

          {/* 1 */}
          <div className="trust-card">
            <div className='content-trust-icon'><div className="trust-icon"><i class="ri-medal-line"></i></div></div>
            <h3>Secret Professionnel</h3>
            <p>
              L'avocat ne peut fournir aucune information sur les dossiers. Confidentialité totale garantie.
            </p>
          </div>

          {/* 2 */}
          <div className="trust-card">
            <div className='content-trust-icon'><div className="trust-icon"><i class="ri-global-line"></i></div></div>
            <h3>Couverture Nationale</h3>
            <p>
              Prestation sur l'ensemble du territoire avec un réseau de confrères disponibles partout.
            </p>
          </div>

          {/* 3 */}
          <div className="trust-card">
            <div className='content-trust-icon'><div className="trust-icon"><i class="ri-time-line"></i></div></div>
            <h3>Sans Limite de Durée</h3>
            <p>
              Aucun délai imposé, le cabinet suit chaque dossier jusqu'à sa résolution complète.
            </p>
          </div>

          {/* 4 */}
          <div className="trust-card">
            <div className='content-trust-icon'><div className="trust-icon"><i class="ri-shake-hands-line"></i></div></div>
            <h3>Solidarité Africaine</h3>
            <p>
              Un système basé sur la solidarité et la liberté individuelle, sans interférence.
            </p>
          </div>

        </div>

      </section>

      <section className="how">
          <div className="how-header">
            <p className="sb-service">Modèle Économique</p>

            <h2 className="services-title">
              Un Modèle  <span className="gold7">Transparent</span>
            </h2>

            <p className="services-subtitle">
              La rémunération forfaitaire est le pilier du projet. Elle garantit un accès permanent à la justice pour<br /> 
              tous les membres tout en assurant une rémunération juste pour le cabinet d'avocats.
            </p>
          </div>

          <div className="services-grid">

          <div className="service-card">
            <div className="service-icon">
              <i class="ri-money-dollar-circle-line"></i>
            </div>
            <h3>Rémunération Forfaitaire</h3>
            <p>72 000€ annuels versés au cabinet d'avocats, soit 6 000€ par mois — supérieur au revenu moyen d'un avocat en France (60 000€).</p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <i class="ri-group-line"></i>
            </div>
            <h3>Cotisation Proportionnelle</h3>
            <p>Chaque association contribue au forfait mensuel proportionnellement au nombre de ses adhérents, pour un partage équitable.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <i class="ri-line-chart-line"></i>
            </div>
            <h3>Sources de Revenus Complémentaires</h3>
            <p>Article 700, honoraires de résultats, expertises judiciaires et dossiers hors communauté (avec déduction prorata temporis du forfait).</p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <i class="ri-file-text-line"></i>
            </div>
            <h3>Convention d'Honoraire</h3>
            <p>Un document contractuel lie le cabinet à l'association de gestion. Révision possible après 3 ans d'observation. Pas de durée minimum au-delà d'un an.</p>
          </div>

        </div>

      </section>

      <section className="cta">

        <div className="cta-content">

          <h2 className='services-title'>
            Rejoignez le <span className="gold7">Réseau</span>
          </h2>

          <p className="cta-text">
            Plus de 850 membres nous ont déjà rejoint. Objectif : 1 000 membres et 20 associations pour lancer officiellement le dispositif.
          </p>

          <p className="cta-subtext">
            Votre association peut devenir <strong>membre fondatrice</strong> du réseau de solidarité juridique.
          </p>

          <div className="cta-buttons">

            <Link to="/offres" className="cta-btn primary">
              <i class="ri-group-line"></i> Offres Associations →
            </Link>

            <Link to="/offres#entreprises" className="cta-btn secondary">
              <i class="ri-community-line"></i> Offre Entreprises
            </Link>

          </div>

        </div>

      </section>

      <section  className="services">
        <div className="how-header">
          <p className="sb-service">Contact</p>

          <h2 className="services-title">
            Prenez  <span className="gold7">Contact</span>
          </h2>

          <p className="services-subtitle">
            Une question sur le projet ? Vous souhaitez que votre association rejoigne le réseau ?<br /> Contactez-nous.
          </p>
        </div>
        <div className="contact-container">

          {/* FORM */}
          <div className="contact-form">

            <form>
              <div className="form-row">
                <input type="text" placeholder="Nom" />
                <input type="text" placeholder="Prénom" />
              </div>

              <input type="email" placeholder="Email" />

              <input type="text" placeholder="Nom de votre association (facultatif)" />

              <select>
                <option>Objet de votre demande</option>
                <option>Adhésion d'une association</option>
                <option>Demande d'assistance judiciaire</option>
                <option>Offre entreprises</option>
                <option>Devenir volontaire</option>
                <option>Partenariat</option>
                <option>Autre</option>
              </select>

              <textarea placeholder="Votre message..." rows="4"></textarea>

              <button type="submit">Envoyer ma demande</button>
            </form>

          </div>

          {/* INFO */}
          <div className="contact-info">

            <h3>Nous Rejoindre</h3>

            <div className="contact-item">
              <span className="icon-form"><i class="ri-mail-line"></i></span>
              <div>
                <p>Email</p>
                <span>contact@jurisconnect.fr</span>
              </div>
            </div>

            <div className="contact-item">
              <span className="icon-form"><i class="ri-map-pin-line"></i></span>
              <div>
                <p>Couverture</p>
                <span>
                  Territoire national français
                  Île-de-France • Normandie
                </span>
              </div>
            </div>

            <div className="contact-item">
              <span className="icon-form"><i class="ri-chat-3-line"></i></span>
              <div>
                <p>WhatsApp</p>
                <span>Rejoignez le groupe de discussion</span>
              </div>
            </div>

            <div className="volunteer">
              <h4>Volontaires recherchés</h4>
              <p>
                Nous recherchons des volontaires pour parcourir le Sud de la France et le Grand Est à la rencontre des associations de villages pour présenter le projet.
                 Contactez-nous si vous souhaitez participer !
              </p>
            </div>

          </div>

        </div>


      </section>

      <Footer/>

    </>
  )
}