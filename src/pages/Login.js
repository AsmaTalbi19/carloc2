import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import logoLight from "../assets/logo-black.png";
import logoDark  from "../assets/logo-white.png";

function LoginForm({ onSignup, darkMode }) {
  const navigate = useNavigate();

  // 🔹 IDENTIFIER (email OU téléphone)
  const [identifier, setIdentifier] = useState("");
  const [errorIdentifier, setErrorIdentifier] = useState("");
  const [errorResetPhone, setErrorResetPhone] = useState("");
const [errorNewPassword, setErrorNewPassword] = useState("");
  const [password, setPassword] = useState("");
  const [errorPassword, setErrorPassword] = useState("");
  const [loading, setLoading] = useState(false);

// 🔐 FORGOT PASSWORD
  const [forgotMode, setForgotMode] = useState(false);
  const [resetPhone, setResetPhone] = useState("");
  const [resetEmail, setResetEmail] = useState(""); // ✅ AJOUT
  const [errorResetEmail, setErrorResetEmail] = useState(""); // ✅ AJOUT
  const [newPassword, setNewPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    let valid = true;

    const emailRegex = /^[A-Za-z0-9._-]+@gmail\.com$/;
    const phoneRegex = /^(05|06|07)[0-9]{8}$/;

    // ✅ email OU téléphone
    if (emailRegex.test(identifier)) {
      setErrorIdentifier("");
    } else if (phoneRegex.test(identifier)) {
      setErrorIdentifier("");
    } else {
      setErrorIdentifier("Email (@gmail.com) ou numéro valide (05/06/07 + 8 chiffres)");
      valid = false;
    }

    // ✅ mot de passe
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

      const user = {
        login: identifier,
        nom: identifier.includes("@") ? identifier.split("@")[0] : identifier,
        prenom: ""
      };

      localStorage.setItem("currentUser", JSON.stringify(user));

      if (identifier === "admin@gmail.com") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    }, 900);
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>

      {/* TITLE */}
      <h2 className="login-title">Connexion</h2>
      <p className="login-subtitle">Bienvenue sur CARLOC</p>

      {/* IDENTIFIER */}
      <div className="lf-field">
        <label>Email ou Téléphone</label>
        <input
          type="text"
          placeholder="email@gmail.com ou 06xxxxxxxx"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          className={`login-input ${errorIdentifier ? "input-error" : ""}`}
        />
        {errorIdentifier && <p className="error-message">{errorIdentifier}</p>}
      </div>

      {/* PASSWORD */}
      <div className="lf-field">
        <label>Mot de passe</label>
        <input
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={`login-input ${errorPassword ? "input-error" : ""}`}
        />
        {errorPassword && <p className="error-message">{errorPassword}</p>}
      </div>

      {/* FORGOT PASSWORD */}
      <a
        href="#forgot"
        className="forgot-link"
        onClick={(e) => {
          e.preventDefault();
          setForgotMode(true);
        }}
      >
        Mot de passe oublié ?
      </a>

      {/* LOGIN BUTTON */}
      <button
        type="submit"
        className={`login-button ${loading ? "loading" : ""}`}
        disabled={loading}
      >
        {loading ? <span className="spinner" /> : "Se connecter"}
      </button>

      {/* DIVIDER */}
      <div className="lf-divider"><span>ou</span></div>

      {/* SIGNUP */}
      <div className="login-links">
        <span>Pas de compte ?</span>
        <a href="#signup" onClick={(e) => { e.preventDefault(); onSignup(); }}>
          Créer un compte →
        </a>
      </div>

      {/* BACK */}
      <button
        type="button"
        className="back-home-btn"
        onClick={() => navigate("/")}
      >
        ← Retour accueil
      </button>

      {/* FORGOT PASSWORD BOX */}
      {forgotMode && (
  <div className="forgot-box">

    <h3>🔐 Réinitialisation mot de passe</h3>

    {/* IDENTIFIANT (EMAIL OU TEL) */}
    <input
      type="text"
      placeholder="Email (@gmail.com) ou Téléphone"
      value={resetEmail}
      onChange={(e) => setResetEmail(e.target.value)}
      className={`login-input ${errorResetEmail ? "input-error" : ""}`}
    />
    {errorResetEmail && (
      <p className="error-message">{errorResetEmail}</p>
    )}

    {/* NOUVEAU MOT DE PASSE */}
    <input
      type="password"
      placeholder="Nouveau mot de passe"
      value={newPassword}
      onChange={(e) => setNewPassword(e.target.value)}
      className={`login-input ${errorNewPassword ? "input-error" : ""}`}
    />
    {errorNewPassword && (
      <p className="error-message">{errorNewPassword}</p>
    )}

    {/* BUTTON */}
    <button
      type="button"
      className="login-button"
      onClick={() => {

  let valid = true;

  const emailRegex = /^[A-Za-z0-9._-]+@gmail\.com$/;
  const phoneRegex = /^(05|06|07)[0-9]{8}$/;

  const value = resetEmail.trim();

  const user = JSON.parse(localStorage.getItem("currentUser"));

  if (!user) {
    alert("Aucun utilisateur connecté");
    return;
  }

  // ❌ champ vide
  if (!value) {
    setErrorResetEmail("Email ou numéro requis");
    valid = false;
  }

  // 📧 EMAIL
  else if (value.includes("@")) {

    if (!emailRegex.test(value)) {
      setErrorResetEmail("Email invalide (@gmail.com)");
      valid = false;
    }
    else if (user.login !== value && user.email !== value) {
      setErrorResetEmail("Email ne correspond pas au compte connecté");
      valid = false;
    }
    else {
      setErrorResetEmail("");
    }
  }

  // 📱 PHONE
  else {

    if (!phoneRegex.test(value)) {
      setErrorResetEmail("Numéro invalide (05/06/07 + 8 chiffres)");
      valid = false;
    }
    else if (user.login !== value && user.phone !== value) {
      setErrorResetEmail("Numéro ne correspond pas au compte connecté");
      valid = false;
    }
    else {
      setErrorResetEmail("");
    }
  }

  // 🔑 PASSWORD
  if (newPassword.length < 8) {
    setErrorNewPassword("Minimum 8 caractères");
    valid = false;
  } else {
    setErrorNewPassword("");
  }

  if (!valid) return;

  // 💾 UPDATE PASSWORD
  user.password = newPassword;
  localStorage.setItem("currentUser", JSON.stringify(user));

  alert("Mot de passe mis à jour !");
  setForgotMode(false);
  setResetEmail("");
  setNewPassword("");
}}
    >
      Réinitialiser
    </button>

    <button
      type="button"
      className="back-home-btn"
      onClick={() => setForgotMode(false)}
    >
      Annuler
    </button>

  </div>
)}
    </form>
  );
}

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

      const user = { email: formData.email, nom: formData.nom, prenom: formData.prenom };
      localStorage.setItem("currentUser", JSON.stringify(user));

      alert("Compte créé avec succès !");
      onBack();
    }, 900);
  };

  return (
    <form className="login-form signup-form" onSubmit={handleSubmit}>
      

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

      <nav className="login-nav">
        <div className="login-nav-logo">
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

      <div className="login-card-container">
        {isLogin
          ? <LoginForm  darkMode={darkMode} onSignup={() => setIsLogin(false)} />
          : <SignupForm darkMode={darkMode} onBack={() => setIsLogin(true)} />
        }
      </div>

      <div className="login-hint">
        <p>💡 Admin : <strong>admin@gmail.com</strong> · Client : tout autre email @gmail.com</p>
      </div>
    </div>
  );
}