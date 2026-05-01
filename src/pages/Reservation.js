import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Reservation.css";
import logoLight from "../assets/logo-black.png";
import logoDark from "../assets/logo-white.png";

/* ---- Stepper commun ---- */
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

export default function Reservation() {
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [dates, setDates] = useState({ start: "", end: "" });
  const [days, setDays] = useState(0);
  const [form, setForm] = useState({
    nom: "", prenom: "", email: "", telephone: "",
    adresse: "", ville: "Béjaïa", codePostal: "",
    dateNaissance: "", permis: "",
    conducteurSupplementaire: false,
    siegeAuto: false,
    assurancePremium: false,
  });
  const [total, setTotal] = useState(0);
  const [errors, setErrors] = useState({});
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const savedCar = localStorage.getItem("selectedCar");
    const savedDates = localStorage.getItem("rentalDates");
    if (savedCar) setCar(JSON.parse(savedCar));
    if (savedDates) {
      const d = JSON.parse(savedDates);
      setDates(d);
      const parse = str => { const [dd,mm,yy] = str.split("/"); return new Date(yy,mm-1,dd); };
      const diff = Math.ceil((parse(d.end) - parse(d.start)) / 86400000);
      setDays(diff > 0 ? diff : 1);
    }
  }, []);

  useEffect(() => {
    if (car && days) {
      let base = car.price * days;
      if (form.conducteurSupplementaire) base += 500 * days;
      if (form.siegeAuto ) base += 1000;
      if (form.assurancePremium) base += 800 * days;
      setTotal(base);
    }
  }, [car, days, form.conducteurSupplementaire, form.siegeAuto, form.assurancePremium]);
useEffect(() => {
  document.documentElement.setAttribute(
    "data-theme",
    darkMode ? "dark" : "light"
  );
}, [darkMode]);
useEffect(() => {
  localStorage.setItem("theme", darkMode ? "dark" : "light");
}, [darkMode]);
  const handle = e => {
    const { name, value, type, checked } = e.target;
    setForm(p => ({ ...p, [name]: type === "checkbox" ? checked : value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!form.nom.trim()) e.nom = "Champ obligatoire";
    if (!form.prenom.trim()) e.prenom = "Champ obligatoire";
    if (!form.email.match(/^[^@]+@[^@]+\.[^@]+$/)) e.email = "Email invalide";
    if (!form.telephone.match(/^(06|05|07)[0-9]{8}$/)) e.telephone = "Ex: 0600000000";
    if (!form.permis.trim()) e.permis = "Champ obligatoire";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!validate()) return;
    const data = {
      ...form, car, dates, days, total,
      reservationId: "CARLOC-" + Math.random().toString(36).substr(2,6).toUpperCase(),
      dateReservation: new Date().toISOString(),
    };
    localStorage.setItem("currentReservation", JSON.stringify(data));
    navigate("/payment");
  };

  /* formats display */
  const fmtDisp = str => {
    if (!str) return "";
    const [d,m,y] = str.split("/");
    const mn = ["jan.","fév.","mar.","avr.","mai","juin","juil.","aoû.","sep.","oct.","nov.","déc."];
    return `${parseInt(d)} ${mn[parseInt(m)-1]} ${y}`;
  };

  if (!car) return (
    <div className="res-loading">
      <div className="res-spinner"/>
      <p>Chargement de votre réservation…</p>
    </div>
  );

  return (
    <div className="res-page">
      {/* NAV */}
      <nav className="res-nav">

  {/* LOGO CORRIGÉ */}
  <div
    className="res-nav-logo"
    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    style={{ cursor: "pointer", display: "flex", alignItems: "center" }}
  >
    <img
      src={darkMode ? logoDark : logoLight}
      alt="CARLOC"
      style={{
        height: "65px",
        width: "auto",
        objectFit: "contain",
        transition: "transform 0.3s ease",
      }}
      onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
      onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
    />
  </div>

  {/* LIENS — TU NE TOUCHE PAS */}
  <div className="res-nav-links">
    <span onClick={() => navigate("/")}>Accueil</span>
    <span onClick={() => navigate("/login")}>Login</span>
  </div>

</nav>

      <div className="res-body">
        <Stepper current={2} />

        <div className="res-page-title">
          <h1>VOTRE <span className="orange">RÉSERVATION</span></h1>
        </div>

        {/* VOITURE CARD */}
        <div className="res-car-card">
          <div className="rcc-img-wrap">
            <img src={car.img} alt={car.name}
              onError={e=>{e.target.src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=300";}}/>
          </div>
          <div className="rcc-info">
            <h2>{car.name}</h2>
            <p className="rcc-sub">
              {cars_auto_includes(car.name) ? "Automatique" : "Manuelle"} · {car.color} · {car.seats} places · {car.trunk}L
            </p>
            <p className="rcc-sub2">200 km inclus · 20 DA/km supp.</p>
          </div>
          <div className="rcc-price">
            <span className="rcc-price-num">{car.price.toLocaleString().replace(",",".")}</span>
            <span className="rcc-price-unit">DA/jour</span>
          </div>
        </div>

        {/* DATES CARD */}
        <div className="res-dates-card">
          <div className="rdc-title">
            <span className="rdc-bar" />
            <h3>DATES DE LOCATION</h3>
          </div>
          <div className="rdc-fields">
            <div className="rdc-field">
              <label>Date de départ</label>
              <div className="rdc-input">
                <span>{dates.start || "—"}</span>
                <span className="rdc-icon">📅</span>
              </div>
            </div>
            <div className="rdc-field">
              <label>Date de retour</label>
              <div className="rdc-input">
                <span>{dates.end || "—"}</span>
                <span className="rdc-icon">📅</span>
              </div>
            </div>
          </div>
          {dates.start && dates.end && (
            <div className="rdc-summary">
              <div className="rdc-sum-left">
                <span className="rdc-sum-label">DÉPART</span>
                <strong>{fmtDisp(dates.start)}</strong>
              </div>
              <span className="rdc-arrow">→</span>
              <div className="rdc-sum-left">
                <span className="rdc-sum-label">RETOUR</span>
                <strong>{fmtDisp(dates.end)}</strong>
              </div>
              <div className="rdc-days-badge">{days} jour{days>1?"s":""}</div>
            </div>
          )}
        </div>

        {/* FORMULAIRE */}
        <form className="res-form" onSubmit={handleSubmit}>
          {/* Infos personnelles */}
          <div className="res-section">
            <div className="res-section-title">
              <span className="res-sec-bar"/>
              <h3>INFORMATIONS PERSONNELLES</h3>
            </div>
            <div className="res-grid-2">
              <div className="res-field">
                <label>Nom *</label>
                <input name="nom" placeholder="Benali" value={form.nom} onChange={handle}
                  className={errors.nom?"err":""}/>
                {errors.nom && <span className="err-msg">{errors.nom}</span>}
              </div>
              <div className="res-field">
                <label>Prénom *</label>
                <input name="prenom" placeholder="Ahmed" value={form.prenom} onChange={handle}
                  className={errors.prenom?"err":""}/>
                {errors.prenom && <span className="err-msg">{errors.prenom}</span>}
              </div>
              <div className="res-field">
                <label>Email *</label>
                <input name="email" type="email" placeholder="email@gmail.com" value={form.email} onChange={handle}
                  className={errors.email?"err":""}/>
                {errors.email && <span className="err-msg">{errors.email}</span>}
              </div>
              <div className="res-field">
                <label>Téléphone *</label>
                <input name="telephone" placeholder="0600000000" value={form.telephone} onChange={handle}
                  className={errors.telephone?"err":""}/>
                {errors.telephone && <span className="err-msg">{errors.telephone}</span>}
              </div>
              <div className="res-field res-field-full">
                <label>Adresse</label>
                <input name="adresse" placeholder="123 Rue Principale" value={form.adresse} onChange={handle}/>
              </div>
              <div className="res-field">
                <label>Ville</label>
                <input name="ville" value={form.ville} onChange={handle}/>
              </div>
              <div className="res-field">
                <label>Code postal</label>
                <input name="codePostal" placeholder="06000" value={form.codePostal} onChange={handle}/>
              </div>
              <div className="res-field">
                <label>Date de naissance</label>
                <input name="dateNaissance" type="date" value={form.dateNaissance} onChange={handle}/>
              </div>
              <div className="res-field">
                <label>N° permis de conduire *</label>
                <input name="permis" placeholder="Ex: 16 123456789" value={form.permis} onChange={handle}
                  className={errors.permis?"err":""}/>
                {errors.permis && <span className="err-msg">{errors.permis}</span>}
              </div>
            </div>
          </div>

          {/* Options */}
          <div className="res-section">
            <div className="res-section-title">
              <span className="res-sec-bar"/>
              <h3>OPTIONS SUPPLÉMENTAIRES</h3>
            </div>
            <div className="res-options">
              {[
                { name:"conducteurSupplementaire", label:"Conducteur supplémentaire", price:"+1500 DA/jour" },
                { name:"siegeAuto", label:"Siège auto enfant", price:"+1 000 DA" },
                { name:"assurancePremium", label:"Assurance premium", price:"+2500 DA/jour" },
              ].map(opt => (
                <label key={opt.name} className={`res-opt${form[opt.name]?" res-opt-on":""}`}>
                  <div className="res-opt-left">
                    <div className={`res-opt-check${form[opt.name]?" res-opt-check-on":""}`}>
                      {form[opt.name] && "✓"}
                    </div>
                    <span className="res-opt-label">{opt.label}</span>
                  </div>
                  <span className="res-opt-price">{opt.price}</span>
                  <input type="checkbox" name={opt.name} checked={form[opt.name]} onChange={handle} hidden/>
                </label>
              ))}
            </div>
          </div>

          {/* Récapitulatif */}
          <div className="res-section">
            <div className="res-section-title">
              <span className="res-sec-bar"/>
              <h3>RÉCAPITULATIF</h3>
            </div>
            <div className="res-recap">
              <div className="recap-row">
                <span>{car.name}</span>
                <span>{car.price.toLocaleString()} DA/jour</span>
              </div>
              <div className="recap-row">
                <span>{days} jour{days>1?"s":"(s)"} × {car.price.toLocaleString()} DA</span>
                <span>{(car.price*days).toLocaleString()} DA</span>
              </div>
              {form.conducteurSupplementaire && (
                <div className="recap-row">
                  <span>Conducteur supplémentaire</span>
                  <span>{(500*days).toLocaleString()} DA</span>
                </div>
              )}
              {form.siegeAuto && (
                <div className="recap-row">
                  <span>Siège auto</span>
                  <span>1 000 DA</span>
                </div>
              )}
              {form.assurancePremium && (
                <div className="recap-row">
                  <span>Assurance premium</span>
                  <span>{(800*days).toLocaleString()} DA</span>
                </div>
              )}
              <div className="recap-row recap-included">
                <span>Assurance incluse</span>
                <span className="green">✓ Incluse</span>
              </div>
              <div className="recap-total">
                <span>Total à payer</span>
                <strong>{total.toLocaleString()} DZD</strong>
              </div>
            </div>
          </div>

          <button type="submit" className="btn-continue">
            CONTINUER VERS LE PAIEMENT →
          </button>
        </form>
      </div>
    </div>
  );
}

/* Helper */
const AUTO_BRANDS = ["Toyota","VW","BMW","Land Rover","Audi","Tesla","Mercedes","Hyundai","Kia","Cupra","Mazda","Nissan","Ford","Volvo","Porsche","Lexus"];
function cars_auto_includes(name) {
  return AUTO_BRANDS.some(b => name.includes(b)) && !["Renault Clio","Seat Ibiza","Peugeot 208","Toyota Yaris","Dacia","Ford Fiesta","Citroën","Suzuki Swift","Opel Corsa","Hyundai i20","Kia Rio","Skoda Fabia","Fiat 500 Hybrid","Renault Mégane","Seat Leon","Volkswagen Polo","Nissan Micra","Mini Cooper","Alfa","Honda Civic"].some(m => name.includes(m.split(" ")[0]) && ["Clio","Ibiza","208","Yaris","Sandero","Fiesta","C3","Swift","Corsa","i20","Rio","Fabia","500 H","Mégane","Leon","Polo","Micra","Cooper","Giulietta","Civic"].some(n=>name.includes(n)));
}