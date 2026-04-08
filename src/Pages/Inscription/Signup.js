import React, { useState } from "react"
import { Link } from "react-router-dom"
import "./Signup.css"

export default function Signup() {

    const [email, setEmail] = useState("")
      const [password, setPassword] = useState("")
    
      const handleSubmit = (e) => {
        e.preventDefault()
        console.log({ email, password })
      }

  return (
    <>
          <div className="c-login ">
            <div className='login-content c-sign'>
              <div className="login-header">
                <Link to="/" className="login-logo">
                    ⚖️ <span><span className="gold-step">ET</span>ENI</span>
                </Link>
    
                <h1>Créer un Compte</h1>
                <p>Rejoignez la plateforme pour trouver votre avocat</p>
              </div>
            {/* FORM */}
                <form onSubmit={handleSubmit} className="login-form">
    
                {/* EMAIL */}

                {/* EMAIL */}
                <div className="form-group">
                    <label>Nom complet</label>
                    <div className="f-group">
                        <div>
                            <i class="ri-user-3-line"></i>
                        </div>
                        <div>
                            <input
                            type="email"
                            placeholder="Pascal Correa"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            />
                        </div>
                    </div>
                </div>

                <div className="form-group">
                    <label>Email</label>
                    <div className="f-group">
                        <div>
                            <i class="ri-mail-line"></i>
                        </div>
                        <div>
                            <input
                            type="email"
                            placeholder="votre@email.fr"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            />
                        </div>
                    </div>
                </div>
    
                {/* PASSWORD */}
                <div className="form-group">
                    <label>Mot de passe</label>
                    <div className="f-group">
                        <div>
                            <i class="ri-key-2-line"></i>
                        </div>
                        <div>
                            <input
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            />
                        </div>
                    </div>
                </div>

                {/* PASSWORD */}
                <div className="form-group">
                    <label>Confirmer le mot de passe</label>
                    <div className="f-group">
                        <div>
                            <i class="ri-key-2-line"></i>
                        </div>
                        <div>
                            <input
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            />
                        </div>
                    </div>
                </div>
    
                {/* BUTTON */}
                <button type="submit" className="login-btn">
                    Se connecter →
                </button>

                <p className="pr-frm">En créant un compte, vous acceptez nos <Link to="" className="lik-con">conditions d'utilisation</Link> et<br/> notre <Link to=""  className="lik-con">politique de confidentialité</Link>.</p>
    
                </form>
                <p className="login-footer">
                    Déjà un compte ?{" "}
                    <Link to="/connexion" className="link">
                        Se connecter
                    </Link>
                </p>
            </div>
          </div>
        </>
  )
}
