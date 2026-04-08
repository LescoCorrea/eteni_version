import React from 'react'
import Navbar from '../../Components/Navbar/Navbar'
import Footer from '../../Components/Footer/Footer'
import './Charte.css'

export default function Charte() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="offre-hero">
        <p className="sb-service">Nos Engagements</p>

          <h1 className="charte-title">
            Charte & <span className="gold-offre">Valeurs</span>
          </h1>

          <p className="desc">
            La Charte des Réseaux de Défense par les Associations de Villages d'Afrique 
            définit les principes fondamentaux de notre engagement solidaire.
          </p>
      </section>

      {/* PRINCIPES */}
      <section className="charte-principes">
        <div className="container grid">

          <div className="charte-card">
            <div className="icon"><i class="ri-service-line"></i></div>
            <h3>Solidarité Communautaire</h3>
            <p>Permettre à la communauté Manjaku et aux autres communautés africaines d'aider leurs membres pris dans des procédures judiciaires, en attaque comme en défense.</p>
          </div>

          <div className="charte-card">
            <div className="icon"><i class="ri-earth-line"></i></div>
            <h3>Inter-Communautaire</h3>
            <p>Chaque communauté doit prendre un avocat hors de sa communauté pour renforcer les liens de solidarité intra-africaine. Le projet est proposé à toutes les communautés d'Afrique.</p>
          </div>

          <div className="charte-card">
            <div className="icon"><i class="ri-award-line"></i></div>
            <h3>Liberté Individuelle</h3>
            <p>Ce dispositif est basé sur la liberté individuelle absolue, sans aucune interférence avec les convictions et croyances religieuses collectives.</p>
          </div>

        </div>
        <div className="container grid">
            <div className="charte-card">
            <div className="icon"><i class="ri-group-line"></i></div>
            <h3>Autonomie des Associations</h3>
            <p>Seuls les membres des associations et leurs familles sont autorisés à être soutenus judiciairement. Les critères d'adhésion restent de la responsabilité de chaque association.</p>
          </div>

          <div className="charte-card">
            <div>
                <span  className="icon"><i class="ri-scales-3-line"></i></span>
            </div>
            <h3>Respect du Droit</h3>
            <p>Le secret professionnel est strictement respecté. L'avocat ne peut fournir aucune information à la structure intermédiaire sur le contenu des dossiers pris en charge.</p>
          </div>

          <div className="charte-card">
            <div className="icon"><i class="ri-shake-hands-line"></i></div>
            <h3>Réseau d'Avocats</h3>
            <p>Les cabinets d'avocats sont invités à faire appel aux confrères du réseau pour la postulation et l'extension des compétences, réduisant les surcoûts.</p>
          </div>
        </div>
      </section>

      {/* VISION */}
      <section className="charte-vision">
            <h2 className="vision-title">
            Vision à <span className="gold-step">Long Terme</span>
          </h2>

          <div className="vision-list">

            <div className="vision-item"><i class="ri-checkbox-circle-line"></i> <span>Nouer des partenariats avec les cabinets d'avocats d'autres communautés africaines dès leur création</span></div>
            <div className="vision-item"><i class="ri-checkbox-circle-line"></i> <span>Recruter de nouveaux collaborateurs avec des compétences complémentaires lors de l'ajout de nouvelles associations</span></div>
            <div className="vision-item"><i class="ri-checkbox-circle-line"></i> <span>Exploiter un réseau d'avocats sur le territoire national, notamment pour la postulation</span></div>
            <div className="vision-item"><i class="ri-checkbox-circle-line"></i> <span>Étendre la couverture en compétences juridiques et judiciaires à de nouveaux domaines du droit</span></div>
            <div className="vision-item"><i class="ri-checkbox-circle-line"></i> <span>Soumettre le projet aux autres communautés d'Afrique pour renforcer la cohésion africaine</span></div>

          </div>
      </section>

      {/* SIGNATURE */}
      <section className="charte-signature">
          <h2>Engagement du Cabinet d'Avocats</h2>

          <p>
            Tout cabinet d'avocats souhaitant rejoindre le réseau doit signer la
             <strong>Charte des Réseaux de Défense par les<br /> Associations de Villages d'Afrique</strong>.
               Cette charte garantit le respect des valeurs de solidarité, de<br /> transparence et de professionnalisme qui fondent notre projet commun.
          </p>

          <div className="quote">
            <div className='quote-content'>
                "Renforcer la solidarité africaine en France par l'accès à la justice pour tous."
            </div>
          </div>
      </section>

      <Footer />
    </>
  )
}