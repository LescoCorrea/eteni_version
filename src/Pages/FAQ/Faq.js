import React from 'react'
import Navbar from '../../Components/Navbar/Navbar'
import Footer from '../../Components/Footer/Footer'
import './Faq.css'

export default function Faq() {

  const toggleFaq = (e) => {
  const item = e.currentTarget.parentElement
  const allItems = document.querySelectorAll(".faq-item")

  allItems.forEach((el) => {
    if (el !== item) {
      el.classList.remove("active")
    }
  })

  item.classList.toggle("active")
}

  return (
    <>
      <Navbar />

      <section className="offre-hero">
        <p className="sb-service">Aide & Support</p>

          <h1 className="charte-title">
            Questions  <span className="gold-offre">Fréquentes</span>
          </h1>

          <p className="desc">
            Retrouvez toutes les réponses sur le fonctionnement du projet, les offres et le dispositif juridique.
          </p>
      </section>

      {/* FAQ */}
      <section className="faq-section">
        <div>

          {/* Catégorie 1 */}
          <h2 className='ti-faq'><i class="ri-separator"></i> Le Projet & le Dispositif</h2>

          <div className="faq-item">
            <button onClick={toggleFaq} className="faq-question">
              Quel est l'objectif du projet Eteni ?
              <span className="ic-faq">
                <i className="ri-arrow-down-s-line"></i>
              </span>
            </button>
            <div className="faq-answer">
              Permettre à la communauté Manjaku et aux communautés africaines en France d'aider leurs membres pris  dans des procéduresjudiciaires, en attaque<br/> comme en défense, grâce à un système de mutualisation solidaire.
            </div>
          </div>

          <div className="faq-item">
            <button onClick={toggleFaq} className="faq-question">
              Comment fonctionne le modèle forfaitaire ?
              <div className='ic-faq'>
                <i className="ri-arrow-down-s-line"></i>
              </div>
            </button>
            <div className="faq-answer">
              Les associations cotisent proportionnellement au nombre de leurs adhérents pour constituer un forfait mensuel de 6 000€ (72 000€/an) versé au cabinet d'avocats. Ce modèle garantit un accès permanent à la justice pour tous les membres.
            </div>
          </div>

          <div className="faq-item">
            <button onClick={toggleFaq} className="faq-question">
              Y a-t-il une limite de durée pour le suivi d'un dossier?
              <div className='ic-faq'><i class="ri-arrow-down-s-line"></i></div>
            </button>
            <div className="faq-answer">
              Non, il n'y a pas de limite de durée de procédure. Le cabinet d'avocats s'engage à suivre chaque dossier jusqu'à son terme complet.
            </div>
          </div>

          <div className="faq-item">
            <button onClick={toggleFaq} className="faq-question">
              Qu'est-ce que la structure intermédiaire ?
              <div className='ic-faq'><i class="ri-arrow-down-s-line"></i></div>
            </button>
            <div className="faq-answer">
              C'est une association de gestion, financée par les frais annuels d'adhésion. Elle centralise les cotisations, reçoit les membres, vérifie l'adéquation du dossier avec les compétences du cabinet et assure la relation avec celui-ci.
            </div>
          </div>

          <div className="faq-item">
            <button onClick={toggleFaq} className="faq-question">
              Ma communauté n'est pas active , puis adhérer ?
              <div className='ic-faq'><i class="ri-arrow-down-s-line"></i></div>
            </button>
            <div className="faq-answer">
              
              Oui ! Si votre communauté n'est pas encore active, votre association sera membre fondatrice de la communauté. Vous contribuerez à la création du réseau de solidarité juridique pour votre communauté.
            </div>
          </div>

          <div className="faq-item">
            <button onClick={toggleFaq} className="faq-question">
              Qui peut bénéficier ?
              <div className='ic-faq'><i class="ri-arrow-down-s-line"></i></div>
            </button>
            <div className="faq-answer">
              Seuls les membres des associations et leurs familles sont autorisés à être soutenus judiciairement. Les critères d'adhésion restent de la responsabilité de chaque association.
            </div>
          </div>

          {/* Catégorie 2 */}
          <h2 className='ti-faq'><i class="ri-separator"></i> Associations & Adhésion</h2>

          <div className="faq-item">
            <button onClick={toggleFaq} className="faq-question">
              Comment mon association peut-elle rejoindre le réseau ?
              <div className='ic-faq'><i class="ri-arrow-down-s-line"></i></div>
            </button>
            <div className="faq-answer">
              Contactez-nous via le formulaire de contact ou le groupe WhatsApp. Votre association sera intégrée et contribuera au forfait mensuel proportionnellement au nombre de ses adhérents.
            </div>
          </div>

          <div className="faq-item">
            <button onClick={toggleFaq} className="faq-question">
              Combien d'associations sont nécessaire pour démarrer ?
              <div className='ic-faq'><i class="ri-arrow-down-s-line"></i></div>
            </button>
            <div className="faq-answer">
              Nous avons besoin d'atteindre 20 associations pour des questions de légitimité. Nous avons déjà dépassé les 850 membres sur les 1 000 attendus.
            </div>
          </div>

          <div className="faq-item">
            <button onClick={toggleFaq} className="faq-question">
              Que se passe-t-il si une association arrête son activité ?
              <div className='ic-faq'><i class="ri-arrow-down-s-line"></i></div>
            </button>
            <div className="faq-answer">
              Ses membres avec un compte client se voient proposer de passer en clients payants pour conserver leur compte et continuer à bénéficier de l'accompagnement juridique.
            </div>
          </div>

          <div className="faq-item">
            <button onClick={toggleFaq} className="faq-question">
              Qu'est-ce que l'article 700 et comment est-il partagé ?
              <div className='ic-faq'><i class="ri-arrow-down-s-line"></i></div>
            </button>
            <div className="faq-answer">
              L'Article 700 est une somme demandée à la partie adverse pour couvrir les frais de justice. Lorsqu'il est obtenu, il est partagé entre les associations des gestionnaires qui ont contribué au dossier. Cela inclut aussi l'article 475.1 (pénal) et 761.1 (administratif).
            </div>
          </div>

          {/* Catégorie 3 */}
          <h2 className='ti-faq'><i class="ri-separator"></i> Cabinet d'Avocats</h2>

          <div className="faq-item">
            <button onClick={toggleFaq} className="faq-question">
              Quels sont les domaines de compétences couverts ?
              <div className='ic-faq'><i class="ri-arrow-down-s-line"></i></div>
            </button>
            <div className="faq-answer">
              Le cabinet intervient dans 4 domaines : droit pénal, droit de la famille, droit des mineurs et droit du travail (salariés comme entreprises).
            </div>
          </div>

          <div className="faq-item">
            <button onClick={toggleFaq} className="faq-question">
              Le cabinet peut-il prendre des dossiers hors communauté ?
              <div className='ic-faq'><i class="ri-arrow-down-s-line"></i></div>
            </button>
            <div className="faq-answer">
              Oui, le cabinet a le droit de prendre d'autres dossiers à condition que le temps consacré soit proportionnellement déduit du forfait mensuel, sur la base du tarif horaire initial fixé au démarrage de la convention.
            </div>
          </div>

          <div className="faq-item">
            <button onClick={toggleFaq} className="faq-question">
              Comment est garanti le secret professionnel ?
              <div className='ic-faq'><i class="ri-arrow-down-s-line"></i></div>
            </button>
            <div className="faq-answer">
              Le secret professionnel est absolu. L'avocat ne peut fournir aucune information à la structure intermédiaire sur le contenu des dossiers pris en charge.
            </div>
          </div>

          <div className="faq-item">
            <button onClick={toggleFaq} className="faq-question">
              Pourquoi le cabinet doit-il être hors communauté  ?
              <div className='ic-faq'><i class="ri-arrow-down-s-line"></i></div>
            </button>
            <div className="faq-answer">
              Chaque communauté doit prendre un avocat hors de sa communauté pour renforcer les liens de solidarité intra-africaine. C'est un principe fondateur de la charte du réseau.
            </div>
          </div>

          <div className="faq-item">
            <button onClick={toggleFaq} className="faq-question">
              La convention peut-elle être révisée ?
              <div className='ic-faq'><i class="ri-arrow-down-s-line"></i></div>
            </button>
            <div className="faq-answer">
              La révision des termes de la convention d'honoraire est possible après 3 années d'observation. Il n'y a pas de durée minimum d'engagement au-delà d'un an.
            </div>
          </div>

          {/* Catégorie 4 */}
          <h2 className='ti-faq'><i class="ri-separator"></i> Entreprises & Particuliers</h2>

          <div className="faq-item">
            <button onClick={toggleFaq} className="faq-question">
              Comment un chef d'entreprise peut-il adhérer ?
              <div className='ic-faq'><i class="ri-arrow-down-s-line"></i></div>
            </button>
            <div className="faq-answer">
              Un chef d'entreprise peut adhérer pour un montant forfaitaire équivalent à une association de 50 adhérents. Sa cotisation va directement dans le budget expertise pour financer les expertises judiciaires.
            </div>
          </div>

          <div className="faq-item">
            <button onClick={toggleFaq} className="faq-question">
              Qu'est ce que l'offre recommandations pour les particuliers ?
              <div className='ic-faq'>
                <i class="ri-arrow-down-s-line"></i>
              </div>
            </button>
            <div className="faq-answer">
              Les dossiers personnels (hors cadre associatif) font l'objet d'une facturation supplémentaire, soit par abonnement, soit par dossier. C'est l'offre recommandations pour les clients individuels.
            </div>
          </div>

          <div className="faq-item">
            <button  onClick={toggleFaq} className="faq-question">
              <span>Comment fonctionne le budget expertise ?</span>
              <div className="ic-faq">
                <i className="ri-arrow-down-s-line"></i>
              </div>
            </button>
            <div className="faq-answer">
              Une cagnotte est constituée pour avancer les frais d'expertises judiciaires. Elle est alimentée par les cotisations des entreprises et d'autres contributions.
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </>
  )
}