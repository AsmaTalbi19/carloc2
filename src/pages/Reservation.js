import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Reservation.css";
import logoLight from "../assets/logo-black.png";
import logoDark from "../assets/logo-white.png";

/* ============================================================
   STEPPER
   ============================================================ */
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

/* ============================================================
   CALENDRIER DATE DE NAISSANCE — adapté dark/light
   ============================================================ */
function BirthDateCalendar({ value, onChange, onClose, darkMode }) {
  const today = new Date();

  // La date max sélectionnable = aujourd'hui - 21 ans
  const maxDate = new Date(
    today.getFullYear() - 21,
    today.getMonth(),
    today.getDate()
  );

  // Date par défaut de la vue : si déjà une valeur, on l'utilise, sinon maxDate
  const parseDate = (str) => {
    if (!str) return null;
    const [d, m, y] = str.split("/");
    return new Date(y, m - 1, d);
  };

  const initDate = value ? parseDate(value) : maxDate;

  const [viewYear, setViewYear] = useState(initDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initDate.getMonth());
  const [showYearPicker, setShowYearPicker] = useState(false);

  const MONTHS_FR = [
    "JANVIER", "FÉVRIER", "MARS", "AVRIL", "MAI", "JUIN",
    "JUILLET", "AOÛT", "SEPTEMBRE", "OCTOBRE", "NOVEMBRE", "DÉCEMBRE"
  ];
  const DAYS_FR = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

  const getDaysInMonth = (y, m) => new Date(y, m + 1, 0).getDate();
  const getFirstDay = (y, m) => {
    let d = new Date(y, m, 1).getDay();
    return d === 0 ? 6 : d - 1;
  };

  const formatDate = (date) =>
    `${String(date.getDate()).padStart(2, "0")}/${String(date.getMonth() + 1).padStart(2, "0")}/${date.getFullYear()}`;

  const formatDisplay = (str) => {
    if (!str) return null;
    const [d, m, y] = str.split("/");
    const mn = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Aoû", "Sep", "Oct", "Nov", "Déc"];
    return `${d} ${mn[parseInt(m) - 1]} ${y}`;
  };

  const isSelected = (d) =>
    value === formatDate(new Date(viewYear, viewMonth, d));

  // Un jour est désactivé s'il est APRÈS maxDate (trop récent → moins de 21 ans)
  const isDisabled = (d) => {
    const cur = new Date(viewYear, viewMonth, d);
    return cur > maxDate;
  };

  // Désactiver les mois/années futurs par rapport à maxDate
  const canGoNext = () => {
    const nextMonth = viewMonth === 11 ? 0 : viewMonth + 1;
    const nextYear = viewMonth === 11 ? viewYear + 1 : viewYear;
    return new Date(nextYear, nextMonth, 1) <= maxDate;
  };

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };

  const nextMonth = () => {
    if (!canGoNext()) return;
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  const handleDayClick = (d) => {
    if (isDisabled(d)) return;
    const clicked = new Date(viewYear, viewMonth, d);
    onChange(formatDate(clicked));
    setTimeout(onClose, 300);
  };

  const handleYearSelect = (year) => {
    setViewYear(year);
    setShowYearPicker(false);
    // Si le mois courant dépasse maxDate pour cette année, ajuster
    if (year === maxDate.getFullYear() && viewMonth > maxDate.getMonth()) {
      setViewMonth(maxDate.getMonth());
    }
  };

  const daysCount = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDay(viewYear, viewMonth);
  const cells = [...Array(firstDay).fill(null), ...Array.from({ length: daysCount }, (_, i) => i + 1)];
  while (cells.length % 7 !== 0) cells.push(null);

  // Années disponibles : de 1930 à maxDate.getFullYear()
  const yearList = [];
  for (let y = maxDate.getFullYear(); y >= 1930; y--) yearList.push(y);

  // Calculer l'âge si une valeur est déjà choisie
  const computeAge = () => {
    if (!value) return null;
    const [d, m, y] = value.split("/").map(Number);
    const birth = new Date(y, m - 1, d);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) age--;
    return age;
  };
  const age = computeAge();

  return (
    <div className="bdcal-overlay" onClick={(e) => { if (e.target.className === "bdcal-overlay") onClose(); }}>
      <div className={`bdcal-modal${darkMode ? " bdcal-dark" : " bdcal-light"}`}>

        {/* EN-TÊTE */}
        <div className="bdcal-header">
          <div className="bdcal-header-left">
            <span className="bdcal-header-icon">🎂</span>
            <div>
              <span className="bdcal-header-title">DATE DE NAISSANCE</span>
              <span className="bdcal-header-sub">Âge minimum requis : 21 ans</span>
            </div>
          </div>
          <button className="bdcal-close" onClick={onClose}>✕</button>
        </div>

        {/* VALEUR SÉLECTIONNÉE */}
        <div className="bdcal-selected-pill">
          <span className="bdcal-pill-icon">📅</span>
          <div className="bdcal-pill-content">
            <span className="bdcal-pill-label">DATE CHOISIE</span>
            <span className="bdcal-pill-val">
              {value ? formatDisplay(value) : "Choisir votre date de naissance…"}
            </span>
          </div>
          {age !== null && (
            <span className={`bdcal-age-badge${age >= 21 ? " bdcal-age-ok" : " bdcal-age-nok"}`}>
              {age} ans ✓
            </span>
          )}
        </div>

        {/* NAVIGATION MOIS */}
        <div className="bdcal-nav">
          <button className="bdcal-nav-btn" onClick={prevMonth}>‹</button>

          <div className="bdcal-nav-center">
            <span className="bdcal-month-label">{MONTHS_FR[viewMonth]}</span>
            <button
              className="bdcal-year-btn"
              onClick={() => setShowYearPicker(!showYearPicker)}
            >
              {viewYear} <span className="bdcal-year-chevron">{showYearPicker ? "▲" : "▼"}</span>
            </button>
          </div>

          <button
            className={`bdcal-nav-btn${!canGoNext() ? " bdcal-nav-disabled" : ""}`}
            onClick={nextMonth}
          >›</button>
        </div>

        {/* SÉLECTEUR D'ANNÉE */}
        {showYearPicker && (
          <div className="bdcal-year-picker">
            {yearList.map(y => (
              <button
                key={y}
                className={`bdcal-year-item${y === viewYear ? " bdcal-year-active" : ""}`}
                onClick={() => handleYearSelect(y)}
              >
                {y}
              </button>
            ))}
          </div>
        )}

        {/* GRILLE CALENDRIER */}
        {!showYearPicker && (
          <>
            <div className="bdcal-grid">
              {DAYS_FR.map(d => (
                <div key={d} className="bdcal-day-name">{d}</div>
              ))}
              {cells.map((d, i) => (
                <div
                  key={i}
                  className={[
                    "bdcal-day",
                    !d ? "bdcal-empty" : "",
                    d && isDisabled(d) ? "bdcal-disabled" : "",
                    d && isSelected(d) ? "bdcal-selected" : "",
                    d && !isDisabled(d) && !isSelected(d) ? "bdcal-clickable" : "",
                  ].join(" ").trim()}
                  onClick={() => d && !isDisabled(d) && handleDayClick(d)}
                >
                  {d || ""}
                </div>
              ))}
            </div>

            {/* LÉGENDE */}
            <div className="bdcal-legend">
              <span className="bdcal-legend-item">
                <span className="bdcal-legend-dot bdcal-legend-dot-disabled" />
                Non sélectionnable (- de 21 ans)
              </span>
              <span className="bdcal-legend-item">
                <span className="bdcal-legend-dot bdcal-legend-dot-ok" />
                Disponible
              </span>
            </div>

            {/* ACTIONS */}
            <div className="bdcal-actions">
              <button className="bdcal-btn-cancel" onClick={onClose}>ANNULER</button>
              <button
                className={`bdcal-btn-confirm${!value ? " bdcal-btn-disabled" : ""}`}
                onClick={() => value && onClose()}
              >
                CONFIRMER
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   RESERVATION PAGE
   ============================================================ */
export default function Reservation() {
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [dates, setDates] = useState({ start: "", end: "" });
  const [days, setDays] = useState(0);
  const [showBirthCal, setShowBirthCal] = useState(false);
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
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") !== "light";
  });

  useEffect(() => {
    const savedCar = localStorage.getItem("selectedCar");
    const savedDates = localStorage.getItem("rentalDates");
    if (savedCar) setCar(JSON.parse(savedCar));
    if (savedDates) {
      const d = JSON.parse(savedDates);
      setDates(d);
      const parse = str => {
        const [dd, mm, yy] = str.split("/");
        return new Date(yy, mm - 1, dd);
      };
      const diff = Math.ceil((parse(d.end) - parse(d.start)) / 86400000);
      setDays(diff > 0 ? diff : 1);
    }
  }, []);

  useEffect(() => {
    if (car && days) {
      let base = car.price * days;
      if (form.conducteurSupplementaire) base += 1500 * days;
      if (form.siegeAuto) base += 1000;
      if (form.assurancePremium) base += 2500 * days;
      setTotal(base);
    }
  }, [car, days, form.conducteurSupplementaire, form.siegeAuto, form.assurancePremium]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const handle = e => {
    const { name, value, type, checked } = e.target;
    setForm(p => ({ ...p, [name]: type === "checkbox" ? checked : value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: "" }));
  };

  /* Calcule l'âge à partir d'une date "DD/MM/YYYY" */
  const getAge = (dateStr) => {
    if (!dateStr) return null;
    const [d, m, y] = dateStr.split("/").map(Number);
    const birth = new Date(y, m - 1, d);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) age--;
    return age;
  };

  const validate = () => {
    const e = {};
    if (!form.nom.trim()) e.nom = "Champ obligatoire";
    if (!form.prenom.trim()) e.prenom = "Champ obligatoire";
    if (!form.email.match(/^[^@]+@[^@]+\.[^@]+$/)) e.email = "Email invalide";
    if (!form.telephone.match(/^(06|05|07)[0-9]{8}$/)) e.telephone = "Ex: 0600000000";
    if (!form.dateNaissance) {
      e.dateNaissance = "Date de naissance obligatoire";
    } else {
      const age = getAge(form.dateNaissance);
      if (age < 21) e.dateNaissance = "Vous devez avoir au moins 21 ans";
    }
    if (!form.permis.trim()) e.permis = "Champ obligatoire";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!validate()) return;
    const data = {
      ...form, car, dates, days, total,
      reservationId: "CARLOC-" + Math.random().toString(36).substr(2, 6).toUpperCase(),
      dateReservation: new Date().toISOString(),
    };
    localStorage.setItem("currentReservation", JSON.stringify(data));
    navigate("/payment");
  };

  const fmtDisp = str => {
    if (!str) return "";
    const [d, m, y] = str.split("/");
    const mn = ["jan.", "fév.", "mar.", "avr.", "mai", "juin", "juil.", "aoû.", "sep.", "oct.", "nov.", "déc."];
    return `${parseInt(d)} ${mn[parseInt(m) - 1]} ${y}`;
  };

  /* Gestion du birthdate depuis le calendrier custom */
  const handleBirthDateChange = (dateStr) => {
    setForm(p => ({ ...p, dateNaissance: dateStr }));
    if (errors.dateNaissance) setErrors(p => ({ ...p, dateNaissance: "" }));
  };

  const age = getAge(form.dateNaissance);

  if (!car) return (
    <div className="res-loading">
      <div className="res-spinner" />
      <p>Chargement de votre réservation…</p>
    </div>
  );

  return (
    <div className="res-page">

      {/* CALENDRIER DATE DE NAISSANCE */}
      {showBirthCal && (
        <BirthDateCalendar
          value={form.dateNaissance}
          onChange={handleBirthDateChange}
          onClose={() => setShowBirthCal(false)}
          darkMode={darkMode}
        />
      )}

      {/* NAV */}
      <nav className="res-nav">
        <div
          className="res-nav-logo"
          onClick={() => navigate("/")}
          style={{ cursor: "pointer", display: "flex", alignItems: "center" }}
        >
          <img
            src={darkMode ? logoDark : logoLight}
            alt="CARLOC"
            style={{ height: "65px", width: "auto", objectFit: "contain", transition: "transform 0.3s ease" }}
            onMouseOver={e => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseOut={e => (e.currentTarget.style.transform = "scale(1)")}
          />
        </div>
        <div className="res-nav-links">
          <span onClick={() => navigate("/")}>Accueil</span>
          <span onClick={() => navigate("/login")}>Login</span>
        </div>
        {/* Toggle dark/light mode */}
        <button
          className="res-theme-toggle"
          onClick={() => setDarkMode(d => !d)}
          title={darkMode ? "Mode clair" : "Mode sombre"}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </nav>

      <div className="res-body">
        <Stepper current={2} />

        <div className="res-page-title">
          <h1>VOTRE <span className="orange">RÉSERVATION</span></h1>
        </div>

        {/* VOITURE CARD */}
        <div className="res-car-card">
          <div className="rcc-img-wrap">
            <img
              src={car.img}
              alt={car.name}
              onError={e => { e.target.src = "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=300"; }}
            />
          </div>
          <div className="rcc-info">
            <h2>{car.name}</h2>
            <p className="rcc-sub">
              {cars_auto_includes(car.name) ? "Automatique" : "Manuelle"} · {car.color} · {car.seats} places · {car.trunk}L
            </p>
            <p className="rcc-sub2">200 km inclus · 20 DA/km supp.</p>
          </div>
          <div className="rcc-price">
            <span className="rcc-price-num">{car.price.toLocaleString()}</span>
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
              <div className="rdc-days-badge">{days} jour{days > 1 ? "s" : ""}</div>
            </div>
          )}
        </div>

        {/* FORMULAIRE */}
        <form className="res-form" onSubmit={handleSubmit}>

          {/* INFOS PERSONNELLES */}
          <div className="res-section">
            <div className="res-section-title">
              <span className="res-sec-bar" />
              <h3>INFORMATIONS PERSONNELLES</h3>
            </div>
            <div className="res-grid-2">
              <div className="res-field">
                <label>Nom *</label>
                <input name="nom" placeholder="Benali" value={form.nom} onChange={handle}
                  className={errors.nom ? "err" : ""} />
                {errors.nom && <span className="err-msg">{errors.nom}</span>}
              </div>
              <div className="res-field">
                <label>Prénom *</label>
                <input name="prenom" placeholder="Ahmed" value={form.prenom} onChange={handle}
                  className={errors.prenom ? "err" : ""} />
                {errors.prenom && <span className="err-msg">{errors.prenom}</span>}
              </div>
              <div className="res-field">
                <label>Email *</label>
                <input name="email" type="email" placeholder="email@gmail.com" value={form.email} onChange={handle}
                  className={errors.email ? "err" : ""} />
                {errors.email && <span className="err-msg">{errors.email}</span>}
              </div>
              <div className="res-field">
                <label>Téléphone *</label>
                <input name="telephone" placeholder="0600000000" value={form.telephone} onChange={handle}
                  className={errors.telephone ? "err" : ""} />
                {errors.telephone && <span className="err-msg">{errors.telephone}</span>}
              </div>
              <div className="res-field res-field-full">
                <label>Adresse</label>
                <input name="adresse" placeholder="123 Rue Principale" value={form.adresse} onChange={handle} />
              </div>
              <div className="res-field">
                <label>Ville</label>
                <input name="ville" value={form.ville} onChange={handle} />
              </div>
              <div className="res-field">
                <label>Code postal</label>
                <input name="codePostal" placeholder="06000" value={form.codePostal} onChange={handle} />
              </div>

              {/* ─── DATE DE NAISSANCE — CALENDRIER CUSTOM ─── */}
              <div className="res-field res-field-full">
                <label>Date de naissance * <span className="res-age-hint">(21 ans minimum)</span></label>
                <button
                  type="button"
                  className={`res-birth-btn${errors.dateNaissance ? " err" : ""}${form.dateNaissance ? " res-birth-filled" : ""}`}
                  onClick={() => setShowBirthCal(true)}
                >
                  <span className="res-birth-icon">🎂</span>
                  <span className="res-birth-val">
                    {form.dateNaissance ? fmtDisp(form.dateNaissance) : "Sélectionner votre date de naissance…"}
                  </span>
                  {age !== null && age >= 21 && (
                    <span className="res-birth-age-ok">{age} ans ✓</span>
                  )}
                  {age !== null && age < 21 && (
                    <span className="res-birth-age-nok">{age} ans ✗</span>
                  )}
                  <span className="res-birth-cal-icon">📅</span>
                </button>
                {errors.dateNaissance && (
                  <span className="err-msg err-msg-birth">⚠ {errors.dateNaissance}</span>
                )}
                {form.dateNaissance && age >= 21 && (
                  <div className="res-birth-valid">
                    ✅ Âge validé — vous avez {age} ans ({form.dateNaissance})
                  </div>
                )}
              </div>
              {/* ─── FIN DATE DE NAISSANCE ─── */}

              <div className="res-field res-field-full">
                <label>N° permis de conduire *</label>
                <input name="permis" placeholder="Ex: 16 123456789" value={form.permis} onChange={handle}
                  className={errors.permis ? "err" : ""} />
                {errors.permis && <span className="err-msg">{errors.permis}</span>}
              </div>
            </div>
          </div>

          {/* OPTIONS */}
          <div className="res-section">
            <div className="res-section-title">
              <span className="res-sec-bar" />
              <h3>OPTIONS SUPPLÉMENTAIRES</h3>
            </div>
            <div className="res-options">
              {[
                { name: "conducteurSupplementaire", label: "Conducteur supplémentaire", price: "+1 500 DA/jour", icon: "👤" },
                { name: "siegeAuto", label: "Siège auto enfant", price: "+1 000 DA", icon: "🪑" },
                { name: "assurancePremium", label: "Assurance premium", price: "+2 500 DA/jour", icon: "🛡️" },
              ].map(opt => (
                <label key={opt.name} className={`res-opt${form[opt.name] ? " res-opt-on" : ""}`}>
                  <div className="res-opt-left">
                    <div className={`res-opt-check${form[opt.name] ? " res-opt-check-on" : ""}`}>
                      {form[opt.name] && "✓"}
                    </div>
                    <span className="res-opt-icon-label">{opt.icon}</span>
                    <span className="res-opt-label">{opt.label}</span>
                  </div>
                  <span className="res-opt-price">{opt.price}</span>
                  <input type="checkbox" name={opt.name} checked={form[opt.name]} onChange={handle} hidden />
                </label>
              ))}
            </div>
          </div>

          {/* RÉCAPITULATIF */}
          <div className="res-section">
            <div className="res-section-title">
              <span className="res-sec-bar" />
              <h3>RÉCAPITULATIF</h3>
            </div>
            <div className="res-recap">
              <div className="recap-row">
                <span>{car.name}</span>
                <span>{car.price.toLocaleString()} DA/jour</span>
              </div>
              <div className="recap-row">
                <span>{days} jour{days > 1 ? "s" : ""} × {car.price.toLocaleString()} DA</span>
                <span>{(car.price * days).toLocaleString()} DA</span>
              </div>
              {form.conducteurSupplementaire && (
                <div className="recap-row">
                  <span>Conducteur supplémentaire</span>
                  <span>{(1500 * days).toLocaleString()} DA</span>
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
                  <span>{(2500 * days).toLocaleString()} DA</span>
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

/* ---- Helper boîte auto ---- */
const AUTO_BRANDS = ["Toyota", "VW", "BMW", "Land Rover", "Audi", "Tesla", "Mercedes", "Hyundai", "Kia", "Cupra", "Mazda", "Nissan", "Ford", "Volvo", "Porsche", "Lexus"];
function cars_auto_includes(name) {
  return AUTO_BRANDS.some(b => name.includes(b)) &&
    !["Clio", "Ibiza FR", "208", "Yaris", "Sandero", "Fiesta", "C3", "Swift", "Corsa", "i20", "Rio", "Fabia", "Polo", "Micra", "Cooper", "Giulietta", "Civic Type"].some(n => name.includes(n));
}