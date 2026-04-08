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

      <section>
  
        <div className="content-title-contact">
            <div>
                <p className="sb-service sb-contact">À Propos</p>
                <h2 className="vision-title">
                    Ce qui Nous <span className="gold-step">Anime</span>
                </h2>
                <p className="par-contact">
                    Une question sur le projet ? Vous souhaitez que votre association rejoigne le réseau ?<br/> Contactez-nous.
                </p>
            </div>
        </div>

        <div className="contact-flex">
            {/* FORMULAIRE */}
            <div className="contact-box">
                <form onSubmit={handleSubmit} className="contact-form">

                <div className="con-form-input">
                    <div className="vh-inp">
                        <input
                            type="text"
                            name="name"
                            placeholder="Votre nom"
                            value={form.name}
                            onChange={handleChange}
                            className="form-input fm-input"
                            required
                        />
                    </div>
                    <div className="vh-inp">
                            <input
                            type="text"
                            name="name"
                            placeholder="Votre Prénom"
                            value={form.name}
                            onChange={handleChange}
                            className="form-input fm-input"
                            required
                        />
                    </div>
                </div>

                <input
                    type="email"
                    name="email"
                    placeholder="Votre email"
                    value={form.email}
                    onChange={handleChange}
                    className="form-input"
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Nom de votre association (facultatif)"
                    value={form.email}
                    onChange={handleChange}
                    className="form-input"
                    required
                />

                <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="form-input"
                    required
                >
                    <option value="">Objet de votre demande</option>
                    <option value="general">Adhésion d'une association</option>
                    <option value="support">Demande d'assistance judiciaire</option>
                    <option value="partenariat">Offres entreprise</option>
                    <option value="partenariat">Devenir volontaire</option>
                    <option value="partenariat">Partenariat inter-communautaire</option>
                    <option value="autre">Autre</option>
                </select>

                <textarea
                    name="message"
                    placeholder="Votre message"
                    value={form.message}
                    onChange={handleChange}
                    className="form-input"
                    required
                ></textarea>

                <button type="submit" className="form-button">
                    Envoyer ma demande
                </button>

                </form>
            </div>

            {/* NOUS REJOINDRE */}
            <div className="contact-box contact-info">

                <h2>Nous Rejoindre</h2>

                <div className="limit-ctn">
                    <div className="con-frm">
                        <span><i class="ri-mail-line"></i></span>
                    </div>
                    <div className="nom-info">
                        <h6>EMAIL</h6>
                        <span>eteni@eteni.fr</span>
                    </div>
                </div>

                <div className="limit-ctn">
                    <div className="con-frm">
                        <span><i class="ri-map-pin-line"></i></span>
                    </div>
                    <div className="nom-info">
                        <h6>Couverture</h6>
                        <span>Territoire national français <br/>Île-de-France • Normandie • Sud • Grand Est</span>
                    </div>
                </div>

                <div className="limit-ctn">
                    <div className="con-frm">
                        <span><i class="ri-chat-3-line"></i></span>
                    </div>
                    <div className="nom-info">
                        <h6>WhatsApp</h6>
                        <span>Rejoignez le groupe de discussion</span>
                    </div>
                </div>

                <div className="cont-volotaire">
                    <h6>Volontaires recherchés</h6>
                    <p>
                    Nous recherchons des volontaires pour parcourir le Sud de la France et le Grand Est à la rencontre des
                     associations de villages pour présenter le projet. Contactez-nous si vous souhaitez participer !
                </p>
                </div>

            </div>
        </div>

      </section>

      <Footer />

    </>
  )
}