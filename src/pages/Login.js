import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import logoLight from "../assets/logo-black.png";
import logoDark  from "../assets/logo-white.png";

/* ================= LOGIN FORM ================= */
function LoginForm({ onSignup, darkMode }) {
  const navigate = useNavigate();
  const [email,         setEmail]         = useState("");
  const [password,      setPassword]      = useState("");
  const [errorEmail,    setErrorEmail]    = useState("");
  const [errorPassword, setErrorPassword] = useState("");
  const [loading,       setLoading]       = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    let valid = true;

    if (!email.endsWith("@gmail.com")) {
      setErrorEmail("Email doit se terminer par @gmail.com");
      valid = false;
    } else {
      setErrorEmail("");
    }

    if (password.length < 8) {
      setErrorPassword("Mot de passe minimum 8 caractères");
      valid = false;
    } else {
      setErrorPassword("");
    }

    if (!valid) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      /* ✅ Redirection selon l'email */
      if (email === "admin@gmail.com") {
        navigate("/admin");   // → Page administrateur
      } else {
        navigate("/");        // → Page d'accueil client
      }
    }, 900);
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      {/* LOGO */}
      <div className="lf-logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <img
          src={darkMode ? logoDark : logoLight}
          alt="CARLOC"
          style={{ height: "70px", width: "auto", cursor: "pointer", transition: "transform 0.3s ease" }}
          onMouseOver={e => (e.currentTarget.style.transform = "scale(1.08)")}
          onMouseOut={e  => (e.currentTarget.style.transform = "scale(1)")}
        />
      </div>

      <h2 className="login-title">Connexion</h2>
      <p  className="login-subtitle">Bienvenue sur CARLOC</p>

      <div className="lf-field">
        <label>Email</label>
        <input
          type="email"
          placeholder="email@gmail.com"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className={`login-input ${errorEmail ? "input-error" : ""}`}
        />
        {errorEmail && <p className="error-message">{errorEmail}</p>}
      </div>

      <div className="lf-field">
        <label>Mot de passe</label>
        <input
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className={`login-input ${errorPassword ? "input-error" : ""}`}
        />
        {errorPassword && <p className="error-message">{errorPassword}</p>}
      </div>

      <a href="#forgot" className="forgot-link">Mot de passe oublié ?</a>

      <button
        type="submit"
        className={`login-button ${loading ? "loading" : ""}`}
        disabled={loading}
      >
        {loading ? <span className="spinner" /> : "Se connecter"}
      </button>

      <div className="lf-divider"><span>ou</span></div>

      <div className="login-links">
        <span>Pas de compte ?</span>
        <a href="#signup" onClick={e => { e.preventDefault(); onSignup(); }}>Créer un compte →</a>
      </div>

      <button type="button" className="back-home-btn" onClick={() => navigate("/")}>
        ← Retour accueil
      </button>
    </form>
  );
}

/* ================= SIGNUP FORM ================= */
function SignupForm({ onBack, darkMode }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ nom:"", prenom:"", email:"", telephone:"", password:"", confirmPassword:"" });
  const [error,   setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const nameRegex  = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/;
    const emailRegex = /^[A-Za-z0-9._-]+@gmail\.com$/;
    const phoneRegex = /^(05|06|07)[0-9]{8}$/;

    if (!nameRegex.test(formData.nom)  || !nameRegex.test(formData.prenom))  return setError("Nom / prénom invalide");
    if (!emailRegex.test(formData.email))                                     return setError("Email invalide (@gmail.com)");
    if (!phoneRegex.test(formData.telephone))                                 return setError("Numéro algérien invalide");
    if (formData.password.length < 8)                                         return setError("Mot de passe trop court");
    if (formData.password !== formData.confirmPassword)                       return setError("Les mots de passe ne correspondent pas");

    setError("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert("Compte créé avec succès !");
      onBack();
    }, 900);
  };

  return (
    <form className="login-form signup-form" onSubmit={handleSubmit}>
      {/* LOGO */}
      <div className="lf-logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <img
          src={darkMode ? logoDark : logoLight}
          alt="CARLOC"
          style={{ height: "65px", width: "auto", cursor: "pointer", transition: "transform 0.3s ease" }}
          onMouseOver={e => (e.currentTarget.style.transform = "scale(1.08)")}
          onMouseOut={e  => (e.currentTarget.style.transform = "scale(1)")}
        />
      </div>

      <h2 className="login-title">Inscription</h2>
      <p  className="login-subtitle">Créer ton compte CARLOC</p>

      <div className="input-row">
        <div className="lf-field"><label>Nom</label>    <input name="nom"    onChange={handleChange} className="login-input" /></div>
        <div className="lf-field"><label>Prénom</label> <input name="prenom" onChange={handleChange} className="login-input" /></div>
      </div>

      <div className="lf-field"><label>Email</label>     <input name="email"     onChange={handleChange} className="login-input" /></div>
      <div className="lf-field"><label>Téléphone</label> <input name="telephone" onChange={handleChange} className="login-input" /></div>
      <div className="lf-field"><label>Mot de passe</label>  <input name="password"        type="password" onChange={handleChange} className="login-input" /></div>
      <div className="lf-field"><label>Confirmer</label>      <input name="confirmPassword" type="password" onChange={handleChange} className="login-input" /></div>

      {error && <p className="error-message">{error}</p>}

      <button className={`login-button ${loading ? "loading" : ""}`} disabled={loading}>
        {loading ? <span className="spinner" /> : "Créer mon compte"}
      </button>

      <button type="button" className="back-home-btn" onClick={onBack}>← Retour connexion</button>
      <button type="button" className="back-home-btn" style={{ marginTop: 6 }} onClick={() => navigate("/")}>🏠 Accueil</button>
    </form>
  );
}

/* ================= MAIN ================= */
export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [darkMode, setDarkMode] = useState(
    document.documentElement.getAttribute("data-theme") !== "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <div className={`login-page-wrapper ${darkMode ? "" : "login-light"}`}>
      <div className="login-blur-bg" />

      {/* NAV */}
      <nav className="login-nav">
        <div className="login-nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <img
            src={darkMode ? logoDark : logoLight}
            alt="CARLOC"
            style={{ height: "65px", width: "auto", cursor: "pointer", transition: "transform 0.3s ease" }}
            onMouseOver={e => (e.currentTarget.style.transform = "scale(1.08)")}
            onMouseOut={e  => (e.currentTarget.style.transform = "scale(1)")}
          />
        </div>
        <div className="login-nav-right">
          <button className="login-nav-home" onClick={() => (window.location.href = "/")}>Accueil</button>
          <div className="login-theme-toggle">
            <span>☀️</span>
            <div className={`ltt-switch ${darkMode ? "ltt-dark" : ""}`} onClick={() => setDarkMode(!darkMode)}>
              <div className="ltt-thumb" />
            </div>
            <span>🌙</span>
          </div>
        </div>
      </nav>

      {/* FORM */}
      <div className="login-card-container">
        {isLogin
          ? <LoginForm  darkMode={darkMode} onSignup={() => setIsLogin(false)} />
          : <SignupForm darkMode={darkMode} onBack={() => setIsLogin(true)} />
        }
      </div>

      {/* HINT */}
      <div className="login-hint">
        <p>💡 Admin : <strong>admin@gmail.com</strong> · Client : tout autre email @gmail.com</p>
      </div>
    </div>
  );
}