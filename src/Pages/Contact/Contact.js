import React, { useState } from "react"
import Navbar from "../../Components/Navbar/Navbar"
import Footer from "../../Components/Footer/Footer"
import "./Contact.css"

export default function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  })

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert("Message envoyé !")
    console.log(form)
  }

  return (
    <>

      <Navbar />

      <section className="offre-hero">
        <p className="sb-service">Contactez-nous</p>

        <h1>
          Nous Sommes à Votre <span className="gold-offre">Écoute</span>
        </h1>

        <p className="desc">
          Une question, un besoin ? N'hésitez pas à nous contacter, notre équipe vous répond rapidement.
        </p>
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

      <Footer />

    </>
  )
}