import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Payment.css";
import logoLight from "../assets/logo-black.png";
import logoDark from "../assets/logo-white.png";


/* ---- Stepper ---- */
function Stepper({ current }) {
  const steps = ["Véhicule", "Réservation", "Paiement", "Confirmation"];
  return (
    <div className="stepper">
      {steps.map((s, i) => {
        const idx = i + 1;
        const done = idx < current;
        const active = idx === current;
        return (
          <React.Fragment key={s}>
            <div className="step-item">
              <div className={`step-circle${done ? " step-done" : active ? " step-active" : ""}`}>
                {done ? "✓" : idx}
              </div>
              <span className={`step-label${active ? " step-label-active" : ""}`}>{s}</span>
            </div>
            {i < steps.length - 1 && (
              <div className={`step-line${done ? " step-line-done" : ""}`} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

/* ---- Navbar ---- */
function Navbar({ darkMode, onToggle }) {
  const navigate = useNavigate();
  return (
    <nav className="payment-navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <img
            src={darkMode ? logoDark : logoLight}
            alt="CARLOC"
            style={{ height: "65px", width: "auto" }}
          />
        </div>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <button className="nav-back-btn" onClick={() => navigate("/reservation")}>
            ← Retour à la réservation
          </button>
          <button
            className="nav-back-btn"
            onClick={onToggle}
            title={darkMode ? "Mode clair" : "Mode sombre"}
          >
            {darkMode ? "☀ Clair" : "🌙 Sombre"}
          </button>
        </div>
      </div>
    </nav>
  );
}

/* ---- Payment ---- */
export default function Payment() {
  const navigate = useNavigate();
  const [reservation, setReservation] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("ccp");
  const [cardInfo, setCardInfo] = useState({ number: "", expiry: "", cvv: "", name: "" });
  const [errors, setErrors] = useState({ number: "", expiry: "", cvv: "", name: "" });
  const [ccpConfirmed, setCcpConfirmed] = useState(false);
  const [cashConfirmed, setCashConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);

  /* ─── Thème synchronisé avec localStorage ─── */
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  /* Applique data-theme sur <html> */
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  /* Écoute les changements depuis d'autres onglets */
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === "theme") setDarkMode(e.newValue === "dark");
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("currentReservation");
    if (saved) {
      setReservation(JSON.parse(saved));
    } else {
      navigate("/");
    }
  }, [navigate]);

  /* ─── Validation ─── */
  const validateCardNumber = (v) => {
    const d = v.replace(/\s/g, "");
    if (!d) return "Numéro de carte requis";
    if (!/^\d{16}$/.test(d)) return "16 chiffres requis";
    return "";
  };
  const validateExpiry = (v) => {
    if (!v) return "Date d'expiration requise";
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(v)) return "Format MM/AA (ex: 12/28)";
    const [month, year] = v.split("/");
    const cy = new Date().getFullYear() % 100;
    const cm = new Date().getMonth() + 1;
    if (parseInt(year) < cy || (parseInt(year) === cy && parseInt(month) < cm)) return "Carte expirée";
    return "";
  };
  const validateCVV = (v) => {
    if (!v) return "CVV requis";
    if (!/^\d{3}$/.test(v)) return "3 chiffres requis";
    return "";
  };
  const validateName = (v) => {
    if (!v) return "Nom requis";
    if (!/^[a-zA-ZÀ-ÿ\s]{3,}$/.test(v)) return "Min 3 lettres";
    return "";
  };

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    let formatted = value;
    let error = "";
    if (name === "number") {
      formatted = value.replace(/\s/g, "").replace(/(\d{4})/g, "$1 ").trim();
      error = validateCardNumber(formatted);
    }
    if (name === "expiry") {
      formatted = value.replace(/\//g, "").replace(/(\d{2})(\d{0,2})/, "$1/$2").trim();
      error = validateExpiry(formatted);
    }
    if (name === "cvv") {
      formatted = value.replace(/\D/g, "").slice(0, 3);
      error = validateCVV(formatted);
    }
    if (name === "name") {
      error = validateName(value);
    }
    setCardInfo((p) => ({ ...p, [name]: formatted }));
    setErrors((p) => ({ ...p, [name]: error }));
  };

  const handleCardBlur = (e) => {
    const { name, value } = e.target;
    const fns = { number: validateCardNumber, expiry: validateExpiry, cvv: validateCVV, name: validateName };
    setErrors((p) => ({ ...p, [name]: fns[name](value) }));
  };

  const isCardValid = () =>
    validateCardNumber(cardInfo.number) === "" &&
    validateExpiry(cardInfo.expiry) === "" &&
    validateCVV(cardInfo.cvv) === "" &&
    validateName(cardInfo.name) === "";

  const isPaymentValid = () => {
    if (!reservation) return false;
    if (paymentMethod === "cib" || paymentMethod === "edahabia") return isCardValid();
    if (paymentMethod === "ccp") return ccpConfirmed;
    if (paymentMethod === "cash") return cashConfirmed;
    return false;
  };

  const handlePayment = () => {
    if (!isPaymentValid()) {
      if (paymentMethod === "cib" || paymentMethod === "edahabia") {
        setErrors({
          number: validateCardNumber(cardInfo.number),
          expiry: validateExpiry(cardInfo.expiry),
          cvv: validateCVV(cardInfo.cvv),
          name: validateName(cardInfo.name),
        });
      }
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const paymentData = {
        ...reservation,
        paymentId: "PAY" + Date.now(),
        paymentDate: new Date().toISOString(),
        paymentMethod,
        status: "payé",
      };
      localStorage.setItem("confirmedReservation", JSON.stringify(paymentData));
      localStorage.removeItem("currentReservation");
      setLoading(false);
      navigate("/confirmation");
    }, 2000);
  };

  if (!reservation) {
    return (
      <div className="payment-loading">
        <div className="spinner" />
        <p>Chargement...</p>
      </div>
    );
  }

  return (
    <>
      <Navbar darkMode={darkMode} onToggle={() => setDarkMode((d) => !d)} />
      <div className="payment-page">
        <div className="payment-container">
          <Stepper current={3} />

          <div className="payment-header">
            <h1>Mode de paiement</h1>
            <p>Finalisez votre réservation</p>
          </div>

          <div className="payment-grid">
            {/* ── RECAP ── */}
            <div className="payment-summary">
              <div className="summary-header">
                <h3>Récapitulatif</h3>
                <span className="res-id">{reservation.reservationId}</span>
              </div>
              <div className="summary-car">
                <img src={reservation.car.img} alt={reservation.car.name} />
                <div>
                  <h4>{reservation.car.name}</h4>
                  <p>{reservation.car.brand}</p>
                </div>
              </div>
              <div className="summary-dates">
                <div>📅 {reservation.dates.start} → {reservation.dates.end}</div>
                <div>📍 Béjaïa Centre</div>
              </div>
              <div className="summary-total">
                <span>Total à payer</span>
                <strong>{reservation.total.toLocaleString()} DA</strong>
              </div>
              <div className="security-badge">🔒 Paiement sécurisé</div>
            </div>

            {/* ── FORM ── */}
            <div className="payment-form">
              {/* Méthodes */}
              <div className="methods-grid">
                {[
                  { id: "ccp",       label: "🏦 CCP / Virement" },
                  { id: "edahabia", label: "💳 EDAHABIA" },
                  { id: "cib",       label: "💳 Carte CIB" },
                  { id: "cash",      label: "💵 Espèces" },
                ].map(({ id, label }) => (
                  <div
                    key={id}
                    className={`method-card${paymentMethod === id ? " active" : ""}`}
                    onClick={() => {
                      setPaymentMethod(id);
                      setCcpConfirmed(false);
                      setCashConfirmed(false);
                    }}
                  >
                    {label}
                  </div>
                ))}
              </div>

              {/* Formulaire carte */}
              {(paymentMethod === "cib" || paymentMethod === "edahabia") && (
                <div className="card-form">
                  <div className="form-group">
                    <label>Numéro de carte</label>
                    <input
                      name="number" value={cardInfo.number}
                      onChange={handleCardChange} onBlur={handleCardBlur}
                      placeholder="1234 5678 9012 3456" maxLength="19"
                      className={errors.number ? "error-input" : ""}
                    />
                    {errors.number && <span className="error-message">{errors.number}</span>}
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Expiration (MM/AA)</label>
                      <input
                        name="expiry" value={cardInfo.expiry}
                        onChange={handleCardChange} onBlur={handleCardBlur}
                        placeholder="MM/AA" maxLength="5"
                        className={errors.expiry ? "error-input" : ""}
                      />
                      {errors.expiry && <span className="error-message">{errors.expiry}</span>}
                    </div>
                    <div className="form-group">
                      <label>CVV</label>
                      <input
                        name="cvv" type="password" value={cardInfo.cvv}
                        onChange={handleCardChange} onBlur={handleCardBlur}
                        maxLength="3"
                        className={errors.cvv ? "error-input" : ""}
                      />
                      {errors.cvv && <span className="error-message">{errors.cvv}</span>}
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Nom sur la carte</label>
                    <input
                      name="name" value={cardInfo.name}
                      onChange={handleCardChange} onBlur={handleCardBlur}
                      placeholder="Jean Dupont"
                      className={errors.name ? "error-input" : ""}
                    />
                    {errors.name && <span className="error-message">{errors.name}</span>}
                  </div>
                </div>
              )}

              {/* CCP */}
              {paymentMethod === "ccp" && (
                <div className="info-box">
                  <p>Virement CCP vers :</p>
                  <strong>123456789</strong>
                  <p>Référence : {reservation.reservationId}</p>
                  <label className="checkbox-label">
                    <input
                      type="checkbox" checked={ccpConfirmed}
                      onChange={(e) => setCcpConfirmed(e.target.checked)}
                    />
                    Je confirme avoir effectué le virement
                  </label>
                </div>
              )}

              {/* Cash */}
              {paymentMethod === "cash" && (
                <div className="info-box">
                  <p>Paiement à l'agence (Béjaïa Centre)</p>
                  <label className="checkbox-label">
                    <input
                      type="checkbox" checked={cashConfirmed}
                      onChange={(e) => setCashConfirmed(e.target.checked)}
                    />
                    Je confirme payer à l'agence
                  </label>
                </div>
              )}

              <button
                className="btn-pay"
                onClick={handlePayment}
                disabled={loading || !isPaymentValid()}
              >
                {loading ? "Traitement..." : `Payer ${reservation.total.toLocaleString()} DA`}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}