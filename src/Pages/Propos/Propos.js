import React from "react"
import Navbar from "../../Components/Navbar/Navbar"
import Footer from "../../Components/Footer/Footer"
import "./Propos.css"

export default function Propos() {

  return (
    <div className="propos">

      <Navbar />

      {/* HERO */}
      <section className="offre-hero">
        <p className="sb-service">À Propos</p>

        <h1>
          Le Projet <span className="gold-offre">Eteni</span>
        </h1>

        <p className="desc">
          Permettre à la communauté Manjaku et aux communautés africaines en France
          d'accéder à un accompagnement juridique professionnel grâce à la solidarité.
        </p>
      </section>

      {/* MISSION */} 
      <section className="propos-section">
        <div className="propos-container-hero">

          <div className="propos-text">
            <p className="subtitle-mission">Notre Mission</p>

            <h2>
              La <span className="gold-mission">Solidarité</span> au Service de la Justice
            </h2>

            <p className="par-mission">
              L'objectif est de permettre à la communauté Manjaku d'aider ses membres pris dans les procédures judiciaires, en attaque comme en défense. Le dispositif
               repose sur la mutualisation des cotisations des associations pour financer un cabinet d'avocats via une rémunération forfaitaire.
            </p>

            <p className="par-mission">
              Une structure intermédiaire, gérée par les associations, assure la relation avec le cabinet d'avocats. Elle reçoit les membres,
               s'assure de l'adéquation du dossier avec les domaines de compétence du cabinet, et transmet la demande.
            </p>

            <p className="par-mission">
              À terme, l'objectif est d'exploiter un réseau d'avocats sur l'ensemble du territoire national,
               en partenariat avec d'autres communautés africaines, pour renforcer la cohésion et la solidarité.
            </p>
          </div>

          {/* STATS */}
          <div className="stats">
            <div className="stat-box">
              <span><i class="ri-group-line"></i></span>
              <h3>850+</h3>
              <p>Membres</p>
            </div>

            <div className="stat-box">
              <span><i class="ri-focus-2-line"></i></span>
              <h3>1000</h3>
              <p>Objectif</p>
            </div>

            <div className="stat-box">
              <span><i class="ri-scales-3-line"></i></span>
              <h3>20</h3>
              <p>Associations</p>
            </div>

            <div className="stat-box">
              <span><i class="ri-global-line"></i></span>
              <h3>National</h3>
              <p>Couverture</p>
            </div>
          </div>

        </div>
      </section>

      {/* FONCTIONNEMENT */}
      <section className="propos-dark">
        <div className="propos-container">

          <h2 className="center-title">
            Comment fonctionne le <span className="gold-step">Projet</span>
          </h2>

          <div className="steps">

            <div className="step">
              <span className="num-step">01</span>
              <div>
                <h3>Les associations cotisent</h3>
                <p>Chaque association contribue au forfait mensuel de 6 000€ proportionnellement au nombre de ses adhérents.</p>
              </div>
            </div>

            <div className="step">
              <span className="num-step">02</span>
              <div>
                <h3>Structure intermédiaire</h3>
                <p>Financée par les frais annuels d'adhésion, elle centralise les demandes et vérifie l'adéquation avec les compétences du cabinet.</p>
              </div>
            </div>

            <div className="step">
              <span className="num-step">03</span>
              <div>
                <h3>Cabinet d'avocats</h3>
                <p>Rémunéré 72 000€/an (supérieur au revenu moyen d'un avocat), il prend en charge les dossiers jusqu'à leur terme sur tout le territoire national.</p>
              </div>
            </div>

            <div className="step">
              <span className="num-step">04</span>
              <div>
                <h3>Le réseau grandit</h3>
                <p>Chaque nouvelle communauté renforce le réseau, permettant la mutualisation des compétences et la réduction des coûts de postulation.</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* VALEURS */}
      <section className="propos-values">
        <div className="propos-container">
          <div className="prp-cnt"><p className="sb-service">Nos Valeurs</p></div>
          <h2 className="vision-title">
            Ce qui Nous <span className="gold-step">Anime</span>
          </h2>

          <div className="values-grid">

            <div className="value-card">
              <div className="con-icn-value"><span><i class="ri-award-line"></i></span></div>
              <h3>Intégrité</h3>
              <p>Transparence totale dans la gestion des cotisations et des dossiers. Secret professionnel absolu.</p>
            </div>

            <div className="value-card">
              <div className="con-icn-value"><span><i class="ri-heart-line"></i></span></div>
              <h3>Solidarité</h3>
              <p>La mutualisation des ressources permet à chaque membre d'accéder à la justice, quelle que soit sa situation.</p>
            </div>

            <div className="value-card">
              <div className="con-icn-value"><span><i class="ri-global-line"></i></span></div>
              <h3>Inter-communautaire</h3>
              <p>Renforcer les liens entre les communautés africaines en France par la solidarité juridique.</p>
            </div>

            <div className="value-card">
              <div className="con-icn-value"><span><i class="ri-medal-2-line"></i></span></div>
              <h3>Excellence</h3>
              <p>Des cabinets d'avocats qualifiés, rémunérés justement, pour un accompagnement professionnel de qualité.</p>
            </div>

          </div>

        </div>
      </section>

      <Footer />

    </div>
  )
}