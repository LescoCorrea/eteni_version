import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";
import "./Marche.css";

export default function Marche() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="offre-hero">
        <p className="sb-service">Le Dispositif</p>

        <h1>
          Comment ça <span className="gold-offre">Marche</span>
        </h1>

        <p className="desc">
          Un dispositif solidaire basé sur la mutualisation des ressources
          pour financer un accompagnement juridique professionnel.
        </p>
      </section>

      {/* STEPS */}
      <section className="sec-marche-steps">

        <div className="marche-steps">
            {/* STEP 1 */}
            <div className="step">
            <div className="step-icon">
                <div className="how-icon">
                <span className='ic-gr'><i class="ri-group-line"></i></span>
                <span className="step-number">01</span>
                </div>
            </div>
            <div>
                <h3 className="step-title">Les associations adhèrent au réseau</h3>
                <p className="par-step">
                Chaque association de village rejoint le réseau en signant la charte et en cotisant proportionnellement au nombre de ses adhérents. Objectif : 20 associations et 1 000 membres pour démarrer.
                </p>
                <ul className="ul-step">
                <li><i class="ri-checkbox-circle-line"></i> Cotisation proportionnelle</li>
                <li><i class="ri-checkbox-circle-line"></i> Membres et familles éligibles</li>
                <li><i class="ri-checkbox-circle-line"></i> Critères d'adhésion libres</li>
                </ul>
            </div>
            </div>

            {/* STEP 2 */}
            <div className="step"> 
            <div className="step-icon">
                <div className="how-icon">
                <span className='ic-gr'><i class="ri-community-line"></i></span>
                <span className="step-number">02</span>
                </div>
            </div>
            <div>
                <h3 className="step-title">Gestion centralisée</h3>
                <p  className="par-step">
                Une association de gestion centralise les cotisations (6 000€/mois), reçoit les membres de la communauté, vérifie l'adéquation du dossier avec les compétences du cabinet, et assure la liaison.
                </p>
                <ul className="ul-step">
                <li><i class="ri-checkbox-circle-line"></i> Centralisation des cotisations</li>
                <li><i class="ri-checkbox-circle-line"></i> Vérification des dossiers</li>
                <li><i class="ri-checkbox-circle-line"></i> Relation avec le cabinet</li>
                </ul>
            </div>
            </div>

            {/* STEP 3 */}
            <div className="step">
            <div className="step-icon">
                <div className="how-icon">
                <span className='ic-gr'><i className="ri-scales-3-line"></i></span>
                <span className="step-number">03</span>
                </div>
            </div>
            <div>
                <h3 className="step-title">Intervention des avocats</h3>
                <p className="par-step">
                L'avocat est l'unique interlocuteur de la communauté. Il prend en charge les dossiers en droit pénal, famille, mineurs et travail sur l'ensemble du territoire national.
                </p>
                <ul className="ul-step">
                <li><i class="ri-checkbox-circle-line"></i> Interlocuteur unique</li>
                <li><i class="ri-checkbox-circle-line"></i> 4 domaines de compétence</li>
                <li><i class="ri-checkbox-circle-line"></i> Couverture nationale</li>
                </ul>
            </div>
            </div>

            {/* STEP 4 */}
            <div className="step">
            <div className="step-icon">
                <div className="how-icon">
                <span className='ic-gr'><i class="ri-award-fill"></i></span>
                <span className="step-number">04</span>
                </div>
            </div>
            <div>
                <h3 className="step-title">Suivi complet et sans limite de durée</h3>
                <p className="par-step">
                Il n'y a pas de limite de durée de procédure. Le secret professionnel est strictement respecté. Le cabinet trouve des confrères pour la postulation ou les compétences spécifiques si nécessaire.
                </p>
                <ul className="ul-step">
                <li><i class="ri-checkbox-circle-line"></i> Aucune limite de durée</li>
                <li><i class="ri-checkbox-circle-line"></i> Secret professionnel garanti</li>
                <li><i class="ri-checkbox-circle-line"></i> Réseau de confrères</li>
                </ul>
            </div>
            </div>
        </div>

      </section>

      {/* DOCUMENTS */}
      <section className="marche-docs">

        <h2>
          Documents <span className="gold-step">Clés</span>
        </h2>

        <div className="docs-container">

          <div className="doc">
            <div className="doc-icon">
                <i class="ri-file-text-line"></i>
            </div>
            <h4>Convention d'Honoraire</h4>
            <p>
                Document contractuel liant le cabinet d'avocats à l'association de gestion.
                 Fixe le tarif horaire, le forfait mensuel et les conditions de collaboration.
            </p>
          </div>

          <div className="doc">
            <div className="doc-icon">
                <i class="ri-shield-check-line"></i>
            </div>
            <h4>Charte du Réseau</h4>
            <p>
                Charte des Réseaux de Défense par les Associations de Villages d'Afrique. Obligatoire pour tout cabinet rejoignant le réseau.
            </p>
          </div>

          <div className="doc">
            <div className="doc-icon">
                <i class="ri-global-line"></i>
            </div>
            <h4>Convention de Partenariat</h4>
            <p>
                Document de partenariat inter-communautaire permettant la postulation et l'extension des compétences entre cabinets du réseau.
            </p>
          </div>

          <div className="doc">
            <div className="doc-icon">
                <i class="ri-group-line"></i>
            </div>
            <h4>Statuts de l’Association</h4>
            <p>
                Statuts de l'association intermédiaire de gestion qui représente l'ensemble des associations membres de la communauté.
            </p>
          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="marche-cta">

        <h2>Prêt à rejoindre le réseau ?</h2>

        <div className="cta-buttons">
          <Link to="/offres" className="btn-primary-marche">
            Voir les offres →
          </Link>

          <Link to="/faq" className="btn-secondary-marche">
            Consulter la FAQ
          </Link>
        </div>

      </section>

      <Footer />
    </>
  );
}