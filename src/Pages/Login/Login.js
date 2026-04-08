import React, { useState } from "react"
import { Link } from "react-router-dom"
import "./Login.css"

export default function Login() {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log({ email, password })
  }

  return (
    <>
      <div className="c-login">
        <div className='login-content'>
          <div className="login-header">
            <Link to="/" className="login-logo">
                ⚖️ <span><span className="gold-step">ET</span>ENI</span>
            </Link>

            <h1>Connexion</h1>
            <p>Accédez à votre espace personnel</p>
          </div>
        {/* FORM */}
            <form onSubmit={handleSubmit} className="login-form">

            {/* EMAIL */}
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

            {/* OPTIONS */}
            <div className="login-options">
                <label>
                <input type="checkbox" />
                    Se souvenir de moi
                </label>

                <Link to="/forgot-password" className="link">
                    Mot de passe oublié ?
                </Link>
            </div>

            {/* BUTTON */}
            <button type="submit" className="login-btn">
                Se connecter →
            </button>

            </form>
            <p className="login-footer">
                Pas encore de compte ?{" "}
                <Link to="/inscription" className="link">
                    Créer un compte
                </Link>
            </p>
        </div>
      </div>
    </>
  )
}
