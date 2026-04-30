import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

/* ---- Login Form ---- */
function LoginForm({ onSignup, darkMode }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorEmail, setErrorEmail] = useState("");
  const [errorPassword, setErrorPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    let valid = true;

    if (!email.endsWith("@gmail.com")) {
      setErrorEmail("L'adresse email doit se terminer par @gmail.com");
      valid = false;
    } else { setErrorEmail(""); }

    if (password.length < 8) {
      setErrorPassword("Le mot de passe doit contenir au moins 8 caractères");
      valid = false;
    } else { setErrorPassword(""); }

    if (valid) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        // Redirection admin
        if (email === "admin@gmail.com") {
          navigate("/admin");
        } else {
          navigate("/");
        }
      }, 900);
    }
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <div className="lf-logo">◆ CARLOC</div>
      <h2 className="login-title">Connexion</h2>
      <p className="login-subtitle">Bienvenue sur votre espace location</p>

      <div className="lf-field">
        <label>Adresse e-mail</label>
        <input
          type="email"
          placeholder="email@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`login-input${errorEmail ? " input-error" : ""}`}
          required
        />
        {errorEmail && <p className="error-message">{errorEmail}</p>}
      </div>

      <div className="lf-field">
        <label>Mot de passe</label>
        <input
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={`login-input${errorPassword ? " input-error" : ""}`}
          required
        />
        {errorPassword && <p className="error-message">{errorPassword}</p>}
      </div>

      <a href="#forgot" className="forgot-link">Mot de passe oublié ?</a>

      <button type="submit" className={`login-button${loading ? " loading" : ""}`} disabled={loading}>
        {loading ? <span className="spinner" /> : "Se connecter"}
      </button>

      <div className="lf-divider"><span>ou</span></div>

      <div className="login-links">
        <span>Pas encore de compte ?</span>
        <a href="#signup" onClick={(e) => { e.preventDefault(); onSignup(); }}>Créer un compte →</a>
      </div>

      <button type="button" className="back-home-btn" onClick={() => navigate("/")}>
        ← Retour à l'accueil
      </button>
    </form>
  );
}

/* ---- Signup Form ---- */
function SignupForm({ onBack }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ nom: "", prenom: "", email: "", telephone: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/;
    const emailRegex = /^[A-Za-z0-9._-]+@gmail\.com$/;
    const phoneRegex = /^(06|05|07)[0-9]{8}$/;

    if (!nameRegex.test(formData.nom) || !nameRegex.test(formData.prenom))
      return setError("Nom/Prénom invalide (lettres uniquement)");
    if (!emailRegex.test(formData.email))
      return setError("Email invalide (@gmail.com requis)");
    if (!phoneRegex.test(formData.telephone))
      return setError("Numéro algérien valide requis (05/06/07)");
    if (formData.password.length < 8)
      return setError("Mot de passe trop court (min 8 caractères)");
    if (formData.password !== formData.confirmPassword)
      return setError("Les mots de passe ne correspondent pas");

    setError("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert("Inscription réussie ! Vous pouvez maintenant vous connecter.");
      onBack();
    }, 900);
  };

  return (
    <form className="login-form signup-form" onSubmit={handleSubmit}>
      <div className="lf-logo">◆ CARLOC</div>
      <h2 className="login-title">Inscription</h2>
      <p className="login-subtitle">Créez votre compte en quelques secondes</p>

      <div className="input-row">
        <div className="lf-field">
          <label>Nom</label>
          <input name="nom" type="text" placeholder="Benali" onChange={handleChange} className="login-input" required />
        </div>
        <div className="lf-field">
          <label>Prénom</label>
          <input name="prenom" type="text" placeholder="Ahmed" onChange={handleChange} className="login-input" required />
        </div>
      </div>

      <div className="lf-field">
        <label>Adresse e-mail</label>
        <input name="email" type="email" placeholder="email@gmail.com" onChange={handleChange} className="login-input" required />
      </div>

      <div className="lf-field">
        <label>Téléphone</label>
        <input name="telephone" type="tel" placeholder="05/06/07XXXXXXXX" onChange={handleChange} className="login-input" required />
      </div>

      <div className="lf-field">
        <label>Mot de passe</label>
        <input name="password" type="password" placeholder="••••••••" onChange={handleChange} className="login-input" required />
      </div>

      <div className="lf-field">
        <label>Confirmer le mot de passe</label>
        <input name="confirmPassword" type="password" placeholder="••••••••" onChange={handleChange} className="login-input" required />
      </div>

      {error && <p className="error-message">{error}</p>}

      <button type="submit" className={`login-button${loading ? " loading" : ""}`} disabled={loading}>
        {loading ? <span className="spinner" /> : "Créer mon compte"}
      </button>

      <div className="login-links" style={{ justifyContent: "center" }}>
        <a href="#back" onClick={(e) => { e.preventDefault(); onBack(); }}>← Retour à la connexion</a>
      </div>

      <button type="button" className="back-home-btn" onClick={() => navigate("/")}>
        ← Retour à l'accueil
      </button>
    </form>
  );
}

/* ---- Main Login Page ---- */
export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [darkMode, setDarkMode] = useState(
    document.documentElement.getAttribute("data-theme") !== "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <div className={`login-page-wrapper${darkMode ? "" : " login-light"}`}>
      <div className="login-blur-bg" />

      {/* Navbar login */}
      <nav className="login-nav">
        <div className="login-nav-logo">◆ CARLOC</div>
        <div className="login-nav-right">
          <button className="login-nav-home" onClick={() => window.location.href = "/"}>
            Accueil
          </button>
          {/* Toggle dark/light */}
          <div className="login-theme-toggle">
            <span>☀️</span>
            <div className={`ltt-switch${darkMode ? " ltt-dark" : ""}`} onClick={() => setDarkMode(!darkMode)}>
              <div className="ltt-thumb" />
            </div>
            <span>🌙</span>
          </div>
        </div>
      </nav>

      <div className="login-card-container">
        {isLogin
          ? <LoginForm onSignup={() => setIsLogin(false)} darkMode={darkMode} />
          : <SignupForm onBack={() => setIsLogin(true)} />
        }
      </div>
    </div>
  );
}