import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";
import "./Offre.css";

export default function Offre() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="offre-hero">
        <p className="sb-service">Nos Offres</p>

        <h1>
          Une Offre pour <span className="gold-offre">Chacun</span>
        </h1>

        <p className="desc">
          Associations, entreprises ou particuliers : découvrez l'offre adaptée à vos besoins juridiques.
        </p>
      </section>

      {/* ASSOCIATIONS */}
      <section className="offre-section">
        <div className="offre-container">

          <div className="offre-left">
            <span className="badge"><i class="ri-group-line"></i> Offre Principale</span>

            <h2>
              Offre <span className="gold-ass">Associations</span>
            </h2>

            <p>
              Les associations adhèrent au réseau et contribuent au forfait mensuel proportionnellement au nombre de leurs adhérents.
            </p>

            <ul>
              <li><i class="ri-check-double-line"></i> Cotisation proportionnelle</li>
              <li><i class="ri-check-double-line"></i> 4 domaines de compétence</li>
              <li><i class="ri-check-double-line"></i> Couverture nationale</li>
              <li><i class="ri-check-double-line"></i> Suivi sans limite</li>
              <li><i class="ri-check-double-line"></i> Secret professionnel</li>
              <li><i class="ri-check-double-line"></i> Famille incluse</li>
              <li><i class="ri-check-double-line"></i> Membre fondateur possible</li>
            </ul>

            <Link to="/contact" className="btn-primary">
              Adhérer au réseau →
            </Link>
          </div>

          <div className="offre-card">
            <p className="price-title">Forfait mensuel global</p>
            <h3>6 000€</h3>
            <p className="price-desc">soit 72 000€ / an — réparti entre les associations membres</p>

            <div className="card-list">
              <p><i class="ri-star-line"></i> <span>Convention d'honoraire contractuelle</span></p>
              <p><i class="ri-star-line"></i> <span>Défense en attaque comme en défense</span></p>
              <p><i class="ri-star-line"></i> <span>Recherche de confrères pour la postulation</span></p>
              <p><i class="ri-star-line"></i> <span>Devoir de conseil intégré</span></p>
              <p><i class="ri-star-line"></i> <span>Possibilité de révision après 3 ans</span></p>
              <p><i class="ri-star-line"></i> <span>Pas de durée minimum au-delà d'un an</span></p>
            </div>
          </div>

        </div>
      </section>

      {/* ENTREPRISES */}
      <section className="offre-section dark">

        <div className="offre-container">

          <div className="offre-card">
            <span className="badge"><i class="ri-hotel-line"></i> Offre Entreprises</span>

            <h6>Budget Expertise</h6>

            <p>
              Les chefs d'entreprise peuvent adhérer pour un montant forfaitaire équivalent à une association de 50 adhérents.
               Leur cotisation va directement dans le budget expertise pour financer les expertises judiciaires.
            </p>

            <ul>
              <li><i class="ri-check-double-line"></i> Montant forfaitaire équivalent à 50 adhérents</li>
              <li><i class="ri-check-double-line"></i> Cotisation non comptabilisée dans le forfait mensuel</li>
              <li><i class="ri-check-double-line"></i> Contribution directe au budget expertise</li>
              <li><i class="ri-check-double-line"></i> Accès au réseau d'avocats partenaires</li>
            </ul>

            <Link to="/contact" className="btn-primary">
              Nous contacter →
            </Link>
          </div>

          <div className="offre-right">
            <h2>
              Offre <span className="gold-off">Entreprises</span>
            </h2>

            <p>
              Vous êtes chef d'entreprise et souhaitez contribuer à la solidarité juridique de votre communauté tout en bénéficiant d'un accès privilégié au réseau d'avocats.
            </p>

            <p>
                Votre contribution abonde directement le budget expertise, permettant de financer les avances nécessaires aux expertises judiciaires pour l'ensemble des membres.
            </p>
          </div>

        </div>

      </section>

      {/* INDIVIDUELS */}
      <section className="offre-section center">

        <span className="badge"><i class="ri-user-3-line"></i> Offre Individuels</span>

        <h2>
          Offre <span className="gold-indi">Recommandations</span>
        </h2>

        <p className="desc-indi">
          Vous n'êtes pas membre d'une association ? Les dossiers personnels peuvent faire l'objet <br /> d'une facturation supplémentaire par abonnement ou par dossier.
        </p>

        <div className="offre-card small ">
          <small className="title-small">
            Lorsqu'une association arrête son activité
          </small>
          <p>
            Ses membres avec un compte client se voient proposer de passer en clients payants pour conserver leur compte et continuer à bénéficier de
             l'accompagnement juridique avant la fin de la participation de l'association.
          </p>
        </div>

        <Link to="/contact" className="btn-primary">
          Demander un devis →
        </Link>

      </section>

      <Footer />
    </>
  );
}