import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Payment.css";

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

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("currentReservation");
    if (saved) {
      setReservation(JSON.parse(saved));
    } else {
      navigate("/");
    }
  }, [navigate]);

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    let formatted = value;

    if (name === "number") {
      formatted = value.replace(/\s/g, "").replace(/(\d{4})/g, "$1 ").trim();
    }

    if (name === "expiry") {
      formatted = value.replace(/\//g, "").replace(/(\d{2})(\d{0,2})/, "$1/$2").trim();
    }

    setCardInfo((prev) => ({ ...prev, [name]: formatted }));
  };

  const handlePayment = () => {
    if (!reservation) return;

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

            <div className="security-badge">
              🔒 Paiement sécurisé
            </div>
          </div>

          {/* FORM */}
          <div className="payment-form">

            {/* METHODS */}
            <div className="methods-grid">

              <div className={`method-card ${paymentMethod === "ccp" ? "active" : ""}`}
                onClick={() => setPaymentMethod("ccp")}>
                🏦 CCP / Virement
              </div>

              <div className={`method-card ${paymentMethod === "edahabia" ? "active" : ""}`}
                onClick={() => setPaymentMethod("edahabia")}>
                💳 EDAHABIA
              </div>

              <div className={`method-card ${paymentMethod === "cib" ? "active" : ""}`}
                onClick={() => setPaymentMethod("cib")}>
                💳 Carte CIB
              </div>

              <div className={`method-card ${paymentMethod === "cash" ? "active" : ""}`}
                onClick={() => setPaymentMethod("cash")}>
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
                    placeholder="1234 5678 9012 3456"
                    maxLength="19"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Expiration</label>
                    <input
                      name="expiry"
                      value={cardInfo.expiry}
                      onChange={handleCardChange}
                      placeholder="MM/AA"
                      maxLength="5"
                    />
                  </div>

                  <div className="form-group">
                    <label>CVV</label>
                    <input
                      name="cvv"
                      type="password"
                      value={cardInfo.cvv}
                      onChange={handleCardChange}
                      maxLength="3"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Nom</label>
                  <input
                    name="name"
                    value={cardInfo.name}
                    onChange={handleCardChange}
                  />
                </div>
              </div>
            )}

            {/* CCP */}
            {paymentMethod === "ccp" && (
              <div className="info-box">
                <p>Virement CCP vers :</p>
                <strong>123456789</strong>
                <p>Référence: {reservation.reservationId}</p>
              </div>
            )}

            {/* CASH */}
            {paymentMethod === "cash" && (
              <div className="info-box">
                <p>Paiement à l'agence</p>
              </div>
            )}

            <button className="btn-pay" onClick={handlePayment} disabled={loading}>
              {loading ? "Traitement..." : `Payer ${reservation.total.toLocaleString()} DA`}
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}