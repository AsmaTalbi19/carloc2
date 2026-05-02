import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Confirmation.css";
import logoLight from "../assets/logo-black.png";
import logoDark from "../assets/logo-white.png";

export default function Confirmation() {
  const navigate = useNavigate();
  const [reservation, setReservation] = useState(null);
  const [signatureData, setSignatureData] = useState(null);
  const [showSignaturePad, setShowSignaturePad] = useState(false);
  const [logoBase64, setLogoBase64] = useState(null);

  /* ─── Thème synchronisé avec localStorage ─── */
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  /* Applique data-theme sur <html> à chaque changement */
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
    const savedResa = localStorage.getItem("confirmedReservation");
    if (savedResa) {
      setReservation(JSON.parse(savedResa));
    } else {
      navigate("/");
    }

    /* Charge le logo en base64 pour le PDF/HTML téléchargeable */
    const loadLogo = async () => {
      try {
        const response = await fetch(logoLight);
        const blob = await response.blob();
        const reader = new FileReader();
        reader.onloadend = () => setLogoBase64(reader.result);
        reader.readAsDataURL(blob);
      } catch {
        setLogoBase64(logoLight);
      }
    };
    loadLogo();
  }, [navigate]);

  /* ─── Téléchargement du contrat ─── */
  const handleDownload = () => {
    if (!reservation) return;

    const formatDate = (d) =>
      new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
    const formatPrice = (p) => p.toLocaleString() + " DA";

    const optionsTotal =
      (reservation.conducteurSupplementaire ? 500 * reservation.days : 0) +
      (reservation.siegeAuto ? 1000 : 0) +
      (reservation.assurancePremium ? 800 * reservation.days : 0);
    const carPricePerDay = Math.round((reservation.total - optionsTotal) / reservation.days);
    const currentDate = new Date().toLocaleString("fr-FR");
    const logoSrc = logoBase64 || logoLight;

    const client = {
      nom: reservation.nom || "Non renseigné",
      prenom: reservation.prenom || "",
      email: reservation.email || "Non renseigné",
      telephone: reservation.telephone || "Non renseigné",
      adresse: reservation.adresse || "Non renseignée",
      ville: reservation.ville || "Non renseignée",
      codePostal: reservation.codePostal || "",
      permis: reservation.permis || "Non renseigné",
      dateNaissance: reservation.dateNaissance || "Non renseignée",
    };
    const fullName = client.prenom ? `${client.prenom} ${client.nom}` : client.nom;

    const html = `<!DOCTYPE html>
<html><head><meta charset="UTF-8"><title>Contrat CARLOC</title>
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body {
    background: #eef2f5;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0.5cm;
    font-family: 'Inter', 'Segoe UI', sans-serif;
  }
  .page {
    width: 21cm;
    min-height: 29.7cm;
    background: white;
    box-shadow: 0 0 10px rgba(0,0,0,0.1);
    margin: 0 auto;
    padding: 0.6cm 0.8cm;
    position: relative;
  }
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #ccc;
    padding-bottom: 8px;
    margin-bottom: 12px;
  }
  .logo { height: 40px; }
  .title {
    font-size: 18px;
    font-weight: 800;
    color: #1a2c3e;
    letter-spacing: -0.3px;
    text-align: center;
    flex:1;
  }
  .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px; }
  .grid3 { display: grid; grid-template-columns: repeat(3,1fr); gap: 8px; margin-bottom: 12px; }
  .card {
    background: #f8fafc;
    padding: 6px 10px;
    border-left: 3px solid #e67e22;
    border-radius: 8px;
  }
  .label { font-size: 9px; text-transform: uppercase; color: #5c6f87; }
  .value { font-size: 11px; font-weight: 600; color: #1a2c3e; }
  .vehicle {
    background: linear-gradient(135deg, #1e2f3f, #2c3e4e);
    color: white;
    padding: 10px 15px;
    border-radius: 12px;
    margin-bottom: 12px;
  }
  .vehicle-name { font-size: 16px; font-weight: 800; }
  .vehicle-brand { font-size: 9px; opacity: 0.8; }
  .features { display: flex; gap: 12px; margin-top: 6px; font-size: 9px; flex-wrap: wrap; }
  .price-table { background: #f8fafc; border-radius: 10px; margin-bottom: 12px; }
  .price-row {
    display: flex; justify-content: space-between;
    padding: 5px 12px; font-size: 10px;
    border-bottom: 1px solid #e2e8f0;
  }
  .price-row.highlight { background: #1e2f3f; color: white; font-weight: 700; }
  .sign-row {
    display: flex;
    gap: 20px;
    margin-top: 15px;
    border-top: 1px solid #ddd;
    padding-top: 12px;
  }
  .sign-box, .stamp-box { flex:1; }
  .sign-line {
    border-bottom: 1px solid #000;
    margin-top: 6px;
    padding: 4px 0;
    min-height: 40px;
  }
  .stamp-placeholder {
    border: 1.5px dashed #e67e22;
    border-radius: 8px;
    background: #fffaf5;
    padding: 8px;
    text-align: center;
    font-size: 9px;
    color: #e67e22;
  }
  .footer {
    background: #1e2f3f;
    color: white;
    font-size: 7px;
    text-align: center;
    padding: 8px;
    margin-top: 15px;
    border-radius: 8px;
  }
  .stamp {
    display: flex;
    justify-content: center;
    gap: 12px;
    align-items: center;
    margin-top: 6px;
    border-top: 1px solid rgba(255,255,255,0.2);
    padding-top: 6px;
  }
  .stamp-circle {
    width: 45px; height: 45px;
    border-radius: 50%;
    border: 1.5px solid #e67e22;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    font-size: 7px;
  }
  @media print {
    body { background: white; padding: 0; }
    .page { box-shadow: none; margin: 0; padding: 0.5cm; }
    .print-hide { display: none; }
  }
  .print-btn {
    background: #1e2f3f;
    color: white;
    border: none;
    padding: 6px 16px;
    border-radius: 20px;
    font-size: 11px;
    margin-top: 12px;
    cursor: pointer;
  }
</style>
</head>
<body>
<div class="page">
  <div class="header">
    <img src="${logoSrc}" class="logo" alt="CARLOC">
    <div class="title">CONTRAT DE LOCATION</div>
    <div style="width:40px;"></div>
  </div>

  <div class="grid2">
    <div class="card"><div class="label">Nom complet</div><div class="value">${fullName}</div></div>
    <div class="card"><div class="label">Date de naissance</div><div class="value">${client.dateNaissance}</div></div>
    <div class="card"><div class="label">Email</div><div class="value">${client.email}</div></div>
    <div class="card"><div class="label">Téléphone</div><div class="value">${client.telephone}</div></div>
    <div class="card"><div class="label">Adresse</div><div class="value">${client.adresse}, ${client.ville} ${client.codePostal}</div></div>
    <div class="card"><div class="label">N° Permis de conduire</div><div class="value">${client.permis}</div></div>
  </div>

  <div class="grid3">
    <div class="card"><div class="label">Début</div><div class="value">${reservation.dates.start}</div></div>
    <div class="card"><div class="label">Fin</div><div class="value">${reservation.dates.end}</div></div>
    <div class="card"><div class="label">Durée</div><div class="value">${reservation.days} jour${reservation.days > 1 ? "s" : ""}</div></div>
  </div>

  <div class="vehicle">
    <div class="vehicle-name">${reservation.car.name}</div>
    <div class="vehicle-brand">${reservation.car.brand}</div>
    <div class="features"><span>🔑 Climatisation</span><span>📡 GPS</span><span>🛞 Assistance</span><span>📍 Béjaïa Centre</span></div>
  </div>

  <div class="price-table">
    <div class="price-row"><span>Tarif journalier</span><span>${formatPrice(carPricePerDay)}</span></div>
    <div class="price-row"><span>Location (${reservation.days}j)</span><span>${formatPrice(carPricePerDay * reservation.days)}</span></div>
    ${reservation.conducteurSupplementaire ? `<div class="price-row"><span>Conducteur sup.</span><span>+${formatPrice(500 * reservation.days)}</span></div>` : ""}
    ${reservation.siegeAuto ? `<div class="price-row"><span>Siège auto enfant</span><span>+1 000 DA</span></div>` : ""}
    ${reservation.assurancePremium ? `<div class="price-row"><span>Assurance premium</span><span>+${formatPrice(800 * reservation.days)}</span></div>` : ""}
    <div class="price-row highlight"><span>TOTAL TTC</span><span>${formatPrice(reservation.total)}</span></div>
  </div>

  <div class="sign-row">
    <div class="sign-box">
      <div class="label">SIGNATURE DU CLIENT</div>
      <div class="sign-line">${signatureData ? `<img src="${signatureData}" style="max-height:40px;">` : "_________________________"}</div>
      <div style="font-size:8px; margin-top:4px;">Fait à Béjaïa, le ${currentDate}</div>
    </div>
    <div class="stamp-box">
      <div class="label">🔏 CACHET AGENCE (remise clés)</div>
      <div class="stamp-placeholder">
        ⬚ Apposer le cachet officiel ici<br>
        <small>obligatoire à la prise en charge</small>
      </div>
    </div>
  </div>

  <div class="footer">
    <div>📧 Copie à ${client.email}</div>
    <div>📍 Présenter permis + carte ID + ce contrat</div>
    <div class="stamp">
      <div class="stamp-circle"><span>CARLOC</span><span>OFFICIEL</span></div>
      <div style="font-size:7px;">Document authentifié<br>N° ${reservation.reservationId}<br>Émis le ${currentDate.substring(0,16)}</div>
    </div>
  </div>
</div>
<div class="print-hide" style="text-align:center; margin-top:8px;">
  <button class="print-btn" onclick="window.print()">🖨️ Imprimer / PDF</button>
</div>
<script>setTimeout(() => window.print(), 300);</script>
</body></html>`;

    const blob = new Blob([html], { type: "text/html" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `CARLOC_Contrat_${reservation.reservationId}.html`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const handleSignature = () => setShowSignaturePad(true);

  const saveSignature = (dataUrl) => {
    setSignatureData(dataUrl);
    setShowSignaturePad(false);
    const updated = { ...reservation, signature: dataUrl };
    localStorage.setItem("confirmedReservation", JSON.stringify(updated));
  };

  if (!reservation) {
    return (
      <div className="conf-loading">
        <div className="spinner" />
        <p>Chargement...</p>
      </div>
    );
  }

  return (
    <div className="confirmation-page">
      <div className="conf-container">
        <div className="conf-card">

          {/* Bouton toggle thème */}
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "16px" }}>
            <button
              onClick={() => setDarkMode((d) => !d)}
              style={{
                background: "var(--bg-3)",
                border: "1px solid var(--border-2)",
                color: "var(--text-2)",
                padding: "6px 16px",
                borderRadius: "50px",
                cursor: "pointer",
                fontSize: "0.78rem",
                fontWeight: "600",
                fontFamily: "'DM Sans', sans-serif",
                transition: "all 0.25s",
              }}
            >
              {darkMode ? "☀ Clair" : "🌙 Sombre"}
            </button>
          </div>

          <div className="conf-icon">✅</div>
          <h1>Réservation confirmée</h1>
          <p className="conf-subtitle">Votre contrat de location est prêt</p>

          <div className="conf-details">
            <div className="detail-row">
              <span>Contrat n°</span>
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
              <span>Total</span>
              <strong className="total">{reservation.total.toLocaleString()} DA</strong>
            </div>
          </div>

          <div className="conf-options">
            <h3>Options</h3>
            <ul>
              {reservation.conducteurSupplementaire && <li>✓ Conducteur supplémentaire</li>}
              {reservation.siegeAuto && <li>✓ Siège auto enfant</li>}
              {reservation.assurancePremium && <li>✓ Assurance premium</li>}
              {!reservation.conducteurSupplementaire && !reservation.siegeAuto && !reservation.assurancePremium && (
                <li>Aucune option</li>
              )}
            </ul>
          </div>

          {signatureData && (
            <div className="signature-preview-section">
              <h3>Signature</h3>
              <img src={signatureData} alt="Signature" className="signature-preview-img" />
            </div>
          )}

          <div className="conf-actions">
            {!signatureData && (
              <button className="btn-signature" onClick={handleSignature}>✍️ Signer</button>
            )}
            <button className="btn-download" onClick={handleDownload}>📄 Télécharger</button>
            <button className="btn-back" onClick={() => navigate("/")}>← Accueil</button>
          </div>

          <div className="conf-info">
            <p>📧 Email de confirmation envoyé</p>
            <p>📍 Agence Béjaïa Centre — Présenter permis + carte ID</p>
          </div>
        </div>
      </div>

      {showSignaturePad && (
        <SignatureModal onSave={saveSignature} onClose={() => setShowSignaturePad(false)} />
      )}
    </div>
  );
}

/* =========================================
   SIGNATURE MODAL
   ========================================= */
function SignatureModal({ onSave, onClose }) {
  const [signature, setSignature] = useState(null);
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      ctx.strokeStyle = "#1e2f3f";
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
    }
  }, []);

  const getPos = (e, canvas) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const start = (e) => {
    drawingRef.current = true;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const { x, y } = getPos(e, canvas);
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e) => {
    if (!drawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const { x, y } = getPos(e, canvas);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stop = () => { drawingRef.current = false; };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
    setSignature(null);
  };

  const saveCanvas = () => setSignature(canvasRef.current.toDataURL());
  const confirm = () => { if (signature) onSave(signature); };

  return (
    <div className="signature-modal-overlay" onClick={onClose}>
      <div className="signature-modal" onClick={(e) => e.stopPropagation()}>
        <h3>Signature</h3>
        <canvas
          ref={canvasRef} width={500} height={150}
          className="signature-canvas"
          onMouseDown={start} onMouseMove={draw}
          onMouseUp={stop} onMouseLeave={stop}
        />
        <div className="signature-buttons">
          <button className="btn-clear" onClick={clearCanvas}>Effacer</button>
          <button className="btn-save-sign" onClick={saveCanvas}>Valider</button>
        </div>
        {signature && (
          <div className="signature-confirm">
            <img src={signature} alt="aperçu" />
            <button className="btn-confirm" onClick={confirm}>Confirmer</button>
          </div>
        )}
        <button className="btn-close" onClick={onClose}>Fermer</button>
      </div>
    </div>
  );
}