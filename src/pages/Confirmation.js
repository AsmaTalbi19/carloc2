import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Confirmation.css";

export default function Confirmation() {
  const navigate = useNavigate();
  const [reservation, setReservation] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("confirmedReservation");
    if (saved) {
      setReservation(JSON.parse(saved));
    } else {
      navigate("/");
    }
  }, [navigate]);

  const handleDownload = () => {
    if (!reservation) return;
    const content = `
      CARLOC - Confirmation de réservation
      ID: ${reservation.reservationId}
      Véhicule: ${reservation.car.name}
      Période: ${reservation.dates.start} → ${reservation.dates.end}
      Total: ${reservation.total.toLocaleString()} DA
    `;
    const blob = new Blob([content], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `reservation_${reservation.reservationId}.txt`;
    link.click();
  };

  if (!reservation) {
    return (
      <div className="conf-loading">
        <div className="spinner"></div>
        <p>Chargement...</p>
      </div>
    );
  }

  return (
    <div className="confirmation-page">
      <div className="conf-container">
        <div className="conf-card">
          <div className="conf-icon">✅</div>
          <h1>Réservation confirmée !</h1>
          <p className="conf-subtitle">
            Votre véhicule a été réservé avec succès
          </p>

          <div className="conf-details">
            <div className="detail-row">
              <span>Numéro de réservation</span>
              <strong>{reservation.reservationId}</strong>
            </div>
            <div className="detail-row">
              <span>Véhicule</span>
              <strong>{reservation.car.name} ({reservation.car.brand})</strong>
            </div>
            <div className="detail-row">
              <span>Période</span>
              <strong>{reservation.dates.start} → {reservation.dates.end}</strong>
            </div>
            <div className="detail-row">
              <span>Durée</span>
              <strong>{reservation.days} jour{reservation.days > 1 ? "s" : ""}</strong>
            </div>
            <div className="detail-row">
              <span>Lieu de prise en charge</span>
              <strong>Béjaïa Centre</strong>
            </div>
            <div className="detail-row">
              <span>Montant total</span>
              <strong className="total">{reservation.total.toLocaleString()} DA</strong>
            </div>
          </div>

          <div className="conf-options">
            <h3>Options sélectionnées</h3>
            <ul>
              {reservation.conducteurSupplementaire && <li>✓ Conducteur supplémentaire</li>}
              {reservation.siegeAuto && <li>✓ Siège auto bébé</li>}
              {reservation.assurancePremium && <li>✓ Assurance premium</li>}
              {!reservation.conducteurSupplementaire && !reservation.siegeAuto && !reservation.assurancePremium && <li>Aucune option supplémentaire</li>}
            </ul>
          </div>

          <div className="conf-actions">
            <button className="btn-download" onClick={handleDownload}>
              📄 Télécharger la confirmation
            </button>
            <button className="btn-back" onClick={() => navigate("/")}>
              ← Retour à l'accueil
            </button>
          </div>

          <div className="conf-info">
            <p>📧 Un email de confirmation vous a été envoyé.</p>
            <p>📍 Présentez-vous à l'agence de Béjaïa Centre avec votre permis et votre carte d'identité.</p>
          </div>
        </div>
      </div>
    </div>
  );
}