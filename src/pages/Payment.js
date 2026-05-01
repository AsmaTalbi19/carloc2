import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Payment.css";
import logoLight from "../assets/logo-black.png";
import logoDark from "../assets/logo-white.png";

/* ---- Stepper (identique) ---- */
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

/* ---- Composant Navbar ---- */
function Navbar() {
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Détecte le thème actuel (classe 'dark' sur le body ou html)
    const checkTheme = () => {
      const darkMode = document.body.classList.contains("dark") ||
                       document.documentElement.classList.contains("dark");
      setIsDark(darkMode);
    };

    checkTheme();

    // Observer les changements de classe sur le body (pour le toggle de thème)
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });

    return () => observer.disconnect();
  }, []);

  const logoSrc = isDark ? logoDark : logoLight;

  return (
    <nav className="payment-navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <img src={logoSrc} alt="Logo" />
        </div>
        <button className="nav-back-btn" onClick={() => navigate("/reservation")}>
          ← Retour à la réservation
        </button>
      </div>
    </nav>
  );
}

export default function Payment() {
  const navigate = useNavigate();
  const [reservation, setReservation] = useState(null);

  const [paymentMethod, setPaymentMethod] = useState("ccp");

  const [cardInfo, setCardInfo] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: "",
  });

  // Validation errors
  const [errors, setErrors] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: "",
  });

  // Additional checkboxes for CCP and Cash
  const [ccpConfirmed, setCcpConfirmed] = useState(false);
  const [cashConfirmed, setCashConfirmed] = useState(false);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("currentReservation");
    if (saved) {
      setReservation(JSON.parse(saved));
    } else {
      navigate("/");
    }
  }, [navigate]);

  // Validation functions
  const validateCardNumber = (value) => {
    const digits = value.replace(/\s/g, "");
    if (!digits) return "Numéro de carte requis";
    if (!/^\d{16}$/.test(digits)) return "16 chiffres requis";
    return "";
  };

  const validateExpiry = (value) => {
    if (!value) return "Date d'expiration requise";
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(value)) return "Format MM/AA (ex: 12/28)";
    const [month, year] = value.split("/");
    const currentYear = new Date().getFullYear() % 100;
    const currentMonth = new Date().getMonth() + 1;
    const expYear = parseInt(year, 10);
    const expMonth = parseInt(month, 10);
    if (expYear < currentYear || (expYear === currentYear && expMonth < currentMonth)) {
      return "Carte expirée";
    }
    return "";
  };

  const validateCVV = (value) => {
    if (!value) return "CVV requis";
    if (!/^\d{3}$/.test(value)) return "3 chiffres requis";
    return "";
  };

  const validateName = (value) => {
    if (!value) return "Nom requis";
    if (!/^[a-zA-Z\s]{3,}$/.test(value)) return "Min 3 lettres et espaces";
    return "";
  };

  // Real-time validation on change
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

    setCardInfo((prev) => ({ ...prev, [name]: formatted }));
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  // On blur
  const handleCardBlur = (e) => {
    const { name, value } = e.target;
    let error = "";
    if (name === "number") error = validateCardNumber(value);
    if (name === "expiry") error = validateExpiry(value);
    if (name === "cvv") error = validateCVV(value);
    if (name === "name") error = validateName(value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  // Check if card form is valid
  const isCardValid = () => {
    return (
      validateCardNumber(cardInfo.number) === "" &&
      validateExpiry(cardInfo.expiry) === "" &&
      validateCVV(cardInfo.cvv) === "" &&
      validateName(cardInfo.name) === ""
    );
  };

  // Global validation before payment
  const isPaymentValid = () => {
    if (!reservation) return false;

    if (paymentMethod === "cib" || paymentMethod === "edahabia") {
      return isCardValid();
    }

    if (paymentMethod === "ccp") {
      return ccpConfirmed;
    }

    if (paymentMethod === "cash") {
      return cashConfirmed;
    }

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
        <div className="spinner"></div>
        <p>Chargement...</p>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="payment-page">
        <div className="payment-container">
          <Stepper current={3} />

          <div className="payment-header">
            <h1>Mode de paiement</h1>
            <p>Finalisez votre réservation</p>
          </div>

          <div className="payment-grid">
            {/* RECAP */}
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

            {/* FORM */}
            <div className="payment-form">
              {/* METHODS */}
              <div className="methods-grid">
                <div
                  className={`method-card ${paymentMethod === "ccp" ? "active" : ""}`}
                  onClick={() => {
                    setPaymentMethod("ccp");
                    setCcpConfirmed(false);
                  }}
                >
                  🏦 CCP / Virement
                </div>
                <div
                  className={`method-card ${paymentMethod === "edahabia" ? "active" : ""}`}
                  onClick={() => {
                    setPaymentMethod("edahabia");
                    setCashConfirmed(false);
                  }}
                >
                  💳 EDAHABIA
                </div>
                <div
                  className={`method-card ${paymentMethod === "cib" ? "active" : ""}`}
                  onClick={() => {
                    setPaymentMethod("cib");
                    setCashConfirmed(false);
                  }}
                >
                  💳 Carte CIB
                </div>
                <div
                  className={`method-card ${paymentMethod === "cash" ? "active" : ""}`}
                  onClick={() => {
                    setPaymentMethod("cash");
                    setCcpConfirmed(false);
                  }}
                >
                  💵 Espèces
                </div>
              </div>

              {/* CARD FORM */}
              {(paymentMethod === "cib" || paymentMethod === "edahabia") && (
                <div className="card-form">
                  <div className="form-group">
                    <label>Numéro de carte</label>
                    <input
                      name="number"
                      value={cardInfo.number}
                      onChange={handleCardChange}
                      onBlur={handleCardBlur}
                      placeholder="1234 5678 9012 3456"
                      maxLength="19"
                      className={errors.number ? "error-input" : ""}
                    />
                    {errors.number && <span className="error-message">{errors.number}</span>}
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Expiration (MM/AA)</label>
                      <input
                        name="expiry"
                        value={cardInfo.expiry}
                        onChange={handleCardChange}
                        onBlur={handleCardBlur}
                        placeholder="MM/AA"
                        maxLength="5"
                        className={errors.expiry ? "error-input" : ""}
                      />
                      {errors.expiry && <span className="error-message">{errors.expiry}</span>}
                    </div>

                    <div className="form-group">
                      <label>CVV</label>
                      <input
                        name="cvv"
                        type="password"
                        value={cardInfo.cvv}
                        onChange={handleCardChange}
                        onBlur={handleCardBlur}
                        maxLength="3"
                        className={errors.cvv ? "error-input" : ""}
                      />
                      {errors.cvv && <span className="error-message">{errors.cvv}</span>}
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Nom sur la carte</label>
                    <input
                      name="name"
                      value={cardInfo.name}
                      onChange={handleCardChange}
                      onBlur={handleCardBlur}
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
                      type="checkbox"
                      checked={ccpConfirmed}
                      onChange={(e) => setCcpConfirmed(e.target.checked)}
                    />
                    Je confirme avoir effectué le virement
                  </label>
                </div>
              )}

              {/* CASH */}
              {paymentMethod === "cash" && (
                <div className="info-box">
                  <p>Paiement à l'agence (Béjaïa Centre)</p>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={cashConfirmed}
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
                {loading
                  ? "Traitement..."
                  : `Payer ${reservation.total.toLocaleString()} DA`}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}