import React from "react";
import { useNavigate } from "react-router-dom";
import "./Contact.css";

function Contact() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message envoyé ✅");
  };

  return (
    <div className="contact-panel">

      <button
        className="back-button"
        onClick={() => navigate("/")}
      >
        ← Retour
      </button>

      <div className="contact-title">
        <h2>CARLOC</h2>
        <h3>CONTACTEZ-NOUS</h3>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>Votre Nom</label>
        <input type="text" placeholder="Saisissez votre nom" required />

        <label>Sujet</label>
        <select required>
          <option value="">Sélectionnez un sujet...</option>
          <option value="reservation">Réservation</option>
          <option value="paiement">Paiement</option>
          <option value="support">Support</option>
        </select>

        <label>Votre Message</label>
        <textarea placeholder="Écrivez votre message ici..." required />

        <button type="submit" className="send-btn">
          ✈ ENVOYER LE MESSAGE
        </button>
      </form>

      <div className="contact-info">
        <p>📞 TÉLÉPHONE : +33 1 23 45 67 89</p>
        <p>💬 WhatsApp</p>
      </div>

    </div>
  );
}

export default Contact;