import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Admin.css";

/* ============================================================
   DONNÉES INITIALES
   ============================================================ */
const INITIAL_VEHICLES = [
  { id:1, name:"Toyota Corolla Hybrid", brand:"Toyota", year:"2024", fuel:"Hybride", seats:5, price:12000, category:"auto", status:"disponible", location:"Béjaïa Centre", lat:36.7525, lng:5.0563, img:"https://images.unsplash.com/photo-1638618164682-12b986ec2a75?w=400" },
  { id:2, name:"VW Golf 8 R-Line", brand:"VW", year:"2023", fuel:"Essence", seats:5, price:14000, category:"auto", status:"en location", location:"Aéroport Béjaïa", lat:36.7170, lng:5.0699, img:"https://images.unsplash.com/photo-1724620962847-adff7bdcb237?w=400" },
  { id:3, name:"BMW Série 3 M", brand:"BMW", year:"2022", fuel:"Essence", seats:5, price:18000, category:"auto", status:"maintenance", location:"Béjaïa Centre", lat:36.7600, lng:5.0700, img:"https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=400" },
  { id:4, name:"Renault Clio 5", brand:"Renault", year:"2022", fuel:"Essence", seats:5, price:8400, category:"manual", status:"disponible", location:"Béjaïa Port", lat:36.7480, lng:5.0880, img:"https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400" },
  { id:5, name:"Peugeot 208", brand:"Peugeot", year:"2024", fuel:"Essence", seats:5, price:10000, category:"manual", status:"en location", location:"Béjaïa Est", lat:36.7300, lng:5.1000, img:"https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400" },
  { id:6, name:"Tesla Model 3", brand:"Tesla", year:"2024", fuel:"Électrique", seats:5, price:30000, category:"auto", status:"disponible", location:"Béjaïa Centre", lat:36.7550, lng:5.0580, img:"https://images.unsplash.com/photo-1617704548623-340376564e68?w=400" },
  { id:7, name:"Mercedes GLC", brand:"Mercedes", year:"2024", fuel:"Diesel", seats:5, price:26000, category:"auto", status:"en location", location:"Béjaïa Ouest", lat:36.7450, lng:5.0400, img:"https://images.unsplash.com/photo-1616422285623-13ff0167c958?w=400" },
  { id:8, name:"Dacia Sandero", brand:"Dacia", year:"2024", fuel:"Essence", seats:5, price:8000, category:"manual", status:"disponible", location:"Béjaïa Centre", lat:36.7510, lng:5.0620, img:"https://images.unsplash.com/photo-1634033633454-009f48512133?w=400" },
];

const SAMPLE_RESERVATIONS = [
  { id:"CAR102", client:"Walid K.", car:"VW Golf 8", start:"12/05/2024", end:"15/05/2024", price:42000, statut:"terminée" },
  { id:"CAR103", client:"Sara M.", car:"BMW Série 3 M", start:"20/06/2024", end:"22/06/2024", price:36000, statut:"confirmée" },
  { id:"CAR104", client:"Karim B.", car:"Tesla Model 3", start:"18/06/2024", end:"19/06/2024", price:30000, statut:"en cours" },
  { id:"CAR105", client:"Amina T.", car:"Renault Clio 5", start:"01/07/2024", end:"05/07/2024", price:33600, statut:"confirmée" },
];

const STATUS_COLOR = { disponible:"#22c55e", "en location":"#3b82f6", maintenance:"#f59e0b", indisponible:"#ef4444" };
const STATUS_BG = { disponible:"rgba(34,197,94,0.12)", "en location":"rgba(59,130,246,0.12)", maintenance:"rgba(245,158,11,0.12)", indisponible:"rgba(239,68,68,0.12)" };
const RES_COLOR = { terminée:"#888", confirmée:"#22c55e", "en cours":"#3b82f6", annulée:"#ef4444" };

const EMPTY_FORM = { name:"", brand:"", year:"", fuel:"Essence", seats:5, price:"", category:"auto", status:"disponible", location:"Béjaïa Centre", img:"" };

/* ============================================================
   MINI MAP (Leaflet via CDN)
   ============================================================ */
function GeoMap({ vehicles, onClose }) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);

  useEffect(() => {
    // Load Leaflet CSS
    if (!document.getElementById("leaflet-css")) {
      const link = document.createElement("link");
      link.id = "leaflet-css";
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);
    }

    const loadLeaflet = () => {
      if (window.L && mapRef.current && !mapInstance.current) {
        const map = window.L.map(mapRef.current).setView([36.752, 5.056], 13);
        mapInstance.current = map;

        window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "© OpenStreetMap"
        }).addTo(map);

        vehicles.forEach(v => {
          const color = STATUS_COLOR[v.status] || "#ff7e20";
          const icon = window.L.divIcon({
            html: `<div style="
              background:${color};width:36px;height:36px;border-radius:50% 50% 50% 0;
              transform:rotate(-45deg);border:3px solid white;
              box-shadow:0 4px 12px rgba(0,0,0,0.4);
              display:flex;align-items:center;justify-content:center;
            "><span style="transform:rotate(45deg);font-size:16px;">🚗</span></div>`,
            className: "",
            iconSize: [36, 36],
            iconAnchor: [18, 36],
          });

          window.L.marker([v.lat, v.lng], { icon })
            .addTo(map)
            .bindPopup(`
              <div style="font-family:sans-serif;min-width:180px;">
                <img src="${v.img}" style="width:100%;height:90px;object-fit:cover;border-radius:8px;margin-bottom:8px;" />
                <strong style="font-size:0.9rem;">${v.name}</strong><br/>
                <span style="font-size:0.75rem;color:#666;">${v.brand} · ${v.year}</span><br/>
                <span style="display:inline-block;margin-top:6px;padding:3px 10px;border-radius:50px;font-size:0.7rem;font-weight:700;
                  background:${STATUS_BG[v.status]};color:${STATUS_COLOR[v.status]};border:1px solid ${STATUS_COLOR[v.status]}">
                  ${v.status}
                </span><br/>
                <span style="font-size:0.75rem;color:#888;margin-top:4px;display:block;">📍 ${v.location}</span>
                <span style="font-size:0.75rem;color:#ff7e20;font-weight:700;">${v.price.toLocaleString()} DA/jour</span>
              </div>
            `);
        });
      }
    };

    if (!window.L) {
      const script = document.createElement("script");
      script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      script.onload = loadLeaflet;
      document.head.appendChild(script);
    } else {
      setTimeout(loadLeaflet, 100);
    }

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, [vehicles]);

  return (
    <div className="geo-overlay" onClick={onClose}>
      <div className="geo-modal" onClick={e => e.stopPropagation()}>
        <div className="geo-header">
          <div className="geo-header-left">
            <span>🗺️</span>
            <div>
              <h3>Géolocalisation des véhicules</h3>
              <span>{vehicles.length} véhicule{vehicles.length > 1 ? "s" : ""} sur la carte</span>
            </div>
          </div>
          <button className="geo-close" onClick={onClose}>✕</button>
        </div>
        <div className="geo-legend">
          {Object.entries(STATUS_COLOR).map(([k, v]) => (
            <div key={k} className="geo-leg-item">
              <div style={{ width:10, height:10, borderRadius:"50%", background:v }} />
              <span>{k.charAt(0).toUpperCase()+k.slice(1)}</span>
            </div>
          ))}
        </div>
        <div ref={mapRef} className="geo-map-container" />
        <div className="geo-vehicles-list">
          {vehicles.map(v => (
            <div key={v.id} className="geo-veh-row">
              <img src={v.img} alt={v.name} />
              <div className="geo-veh-info">
                <strong>{v.name}</strong>
                <span>📍 {v.location}</span>
              </div>
              <div className="geo-veh-status" style={{ background:STATUS_BG[v.status], color:STATUS_COLOR[v.status], border:`1px solid ${STATUS_COLOR[v.status]}` }}>
                {v.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   VEHICLE FORM MODAL
   ============================================================ */
function VehicleForm({ vehicle, onSave, onClose }) {
  const [form, setForm] = useState(vehicle || EMPTY_FORM);
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 10); }, []);

  const close = () => { setVisible(false); setTimeout(onClose, 350); };
  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = e => {
    e.preventDefault();
    if (!form.name || !form.brand || !form.price) return;
    onSave({ ...form, price: Number(form.price), seats: Number(form.seats), id: vehicle?.id || Date.now(), lat: vehicle?.lat || 36.7525, lng: vehicle?.lng || 5.0563 });
    close();
  };

  return (
    <div className={`vf-overlay${visible ? " vf-visible" : ""}`} onClick={close}>
      <div className={`vf-modal${visible ? " vf-modal-visible" : ""}`} onClick={e => e.stopPropagation()}>
        <div className="vf-header">
          <h3>{vehicle ? "Modifier le véhicule" : "Ajouter un véhicule"}</h3>
          <button className="vf-close" onClick={close}>✕</button>
        </div>
        <form onSubmit={submit} className="vf-form">
          <div className="vf-row">
            <div className="vf-field">
              <label>Nom du véhicule *</label>
              <input name="name" value={form.name} onChange={handle} placeholder="Toyota Corolla..." required />
            </div>
            <div className="vf-field">
              <label>Marque *</label>
              <input name="brand" value={form.brand} onChange={handle} placeholder="Toyota" required />
            </div>
          </div>
          <div className="vf-row">
            <div className="vf-field">
              <label>Année</label>
              <input name="year" value={form.year} onChange={handle} placeholder="2024" />
            </div>
            <div className="vf-field">
              <label>Carburant</label>
              <select name="fuel" value={form.fuel} onChange={handle}>
                {["Essence","Diesel","Hybride","Électrique"].map(f => <option key={f}>{f}</option>)}
              </select>
            </div>
          </div>
          <div className="vf-row">
            <div className="vf-field">
              <label>Prix / jour (DA) *</label>
              <input name="price" type="number" value={form.price} onChange={handle} placeholder="12000" required min="1000" />
            </div>
            <div className="vf-field">
              <label>Nombre de places</label>
              <input name="seats" type="number" value={form.seats} onChange={handle} min="2" max="9" />
            </div>
          </div>
          <div className="vf-row">
            <div className="vf-field">
              <label>Catégorie</label>
              <select name="category" value={form.category} onChange={handle}>
                <option value="auto">Automatique</option>
                <option value="manual">Manuelle</option>
              </select>
            </div>
            <div className="vf-field">
              <label>Statut</label>
              <select name="status" value={form.status} onChange={handle}>
                {["disponible","en location","maintenance","indisponible"].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div className="vf-field">
            <label>Lieu actuel</label>
            <input name="location" value={form.location} onChange={handle} placeholder="Béjaïa Centre" />
          </div>
          <div className="vf-field">
            <label>URL Image</label>
            <input name="img" value={form.img} onChange={handle} placeholder="https://..." />
            {form.img && <img src={form.img} alt="preview" className="vf-preview" />}
          </div>
          <div className="vf-actions">
            <button type="button" className="vf-btn-cancel" onClick={close}>Annuler</button>
            <button type="submit" className="vf-btn-save">
              {vehicle ? "💾 Enregistrer les modifications" : "➕ Ajouter le véhicule"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ============================================================
   ADMIN PAGE
   ============================================================ */
export default function Admin() {
  const navigate = useNavigate();
  const [vehicles, setVehicles] = useState(INITIAL_VEHICLES);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showMap, setShowMap] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editVehicle, setEditVehicle] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("tous");
  const [toast, setToast] = useState("");
  const [darkMode, setDarkMode] = useState(true);
  const [sideOpen, setSideOpen] = useState(true);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const showToast = (msg, type = "ok") => {
    setToast({ msg, type });
    setTimeout(() => setToast(""), 3000);
  };

  const handleSave = (v) => {
    if (editVehicle) {
      setVehicles(prev => prev.map(x => x.id === v.id ? v : x));
      showToast("✅ Véhicule modifié avec succès");
    } else {
      setVehicles(prev => [...prev, v]);
      showToast("✅ Véhicule ajouté avec succès");
    }
    setEditVehicle(null);
    setShowForm(false);
  };

  const handleDelete = (id) => {
    setVehicles(prev => prev.filter(v => v.id !== id));
    setDeleteConfirm(null);
    showToast("🗑️ Véhicule supprimé");
  };

  const handleEdit = (v) => {
    setEditVehicle(v);
    setShowForm(true);
  };

  const filtered = vehicles.filter(v => {
    const matchSearch = v.name.toLowerCase().includes(search.toLowerCase()) || v.brand.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "tous" || v.status === filterStatus;
    return matchSearch && matchStatus;
  });

  // Stats
  const stats = {
    total: vehicles.length,
    disponible: vehicles.filter(v => v.status === "disponible").length,
    enLocation: vehicles.filter(v => v.status === "en location").length,
    maintenance: vehicles.filter(v => v.status === "maintenance").length,
    revenue: SAMPLE_RESERVATIONS.reduce((acc, r) => acc + r.price, 0),
    reservations: SAMPLE_RESERVATIONS.length,
  };

  const tabs = [
    { id:"dashboard", label:"Dashboard", icon:"📊" },
    { id:"vehicles", label:"Véhicules", icon:"🚗" },
    { id:"reservations", label:"Réservations", icon:"📅" },
    { id:"geoloc", label:"Géolocalisation", icon:"🗺️" },
  ];

  return (
    <div className={`admin-wrapper${darkMode ? "" : " admin-light"}`}>
      {/* TOAST */}
      {toast && <div className={`admin-toast${toast.type === "err" ? " toast-err" : ""}`}>{toast.msg}</div>}

      {/* MAP */}
      {showMap && <GeoMap vehicles={vehicles} onClose={() => setShowMap(false)} />}

      {/* VEHICLE FORM */}
      {showForm && (
        <VehicleForm
          vehicle={editVehicle}
          onSave={handleSave}
          onClose={() => { setShowForm(false); setEditVehicle(null); }}
        />
      )}

      {/* DELETE CONFIRM */}
      {deleteConfirm && (
        <div className="del-overlay" onClick={() => setDeleteConfirm(null)}>
          <div className="del-modal" onClick={e => e.stopPropagation()}>
            <div className="del-icon">🗑️</div>
            <h3>Supprimer ce véhicule ?</h3>
            <p>Cette action est irréversible. Le véhicule sera définitivement supprimé.</p>
            <div className="del-actions">
              <button onClick={() => setDeleteConfirm(null)}>Annuler</button>
              <button className="del-confirm" onClick={() => handleDelete(deleteConfirm)}>Supprimer</button>
            </div>
          </div>
        </div>
      )}

      {/* SIDEBAR */}
      <aside className={`admin-sidebar${sideOpen ? "" : " sidebar-collapsed"}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">◆ {sideOpen ? "CARLOC" : ""}</div>
          <button className="sidebar-toggle" onClick={() => setSideOpen(!sideOpen)}>
            {sideOpen ? "◀" : "▶"}
          </button>
        </div>
        <div className="sidebar-admin-badge">
          <div className="sab-avatar">AD</div>
          {sideOpen && <div><strong>Administrateur</strong><span>admin@gmail.com</span></div>}
        </div>
        <nav className="sidebar-nav">
          {tabs.map(t => (
            <button
              key={t.id}
              className={`snav-btn${activeTab === t.id ? " snav-active" : ""}`}
              onClick={() => { setActiveTab(t.id); if (t.id === "geoloc") setShowMap(true); }}
            >
              <span className="snav-icon">{t.icon}</span>
              {sideOpen && <span>{t.label}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="dark-toggle-row">
            {sideOpen && <span>Mode {darkMode ? "Sombre" : "Clair"}</span>}
            <div className={`dt-switch${darkMode ? " dt-dark" : ""}`} onClick={() => setDarkMode(!darkMode)}>
              <div className="dt-thumb" />
            </div>
          </div>
          <button className="snav-btn logout-btn" onClick={() => navigate("/login")}>
            <span className="snav-icon">🚪</span>
            {sideOpen && <span>Déconnexion</span>}
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <main className="admin-main">
        {/* Top bar */}
        <header className="admin-topbar">
          <div className="topbar-left">
            <h1>{tabs.find(t => t.id === activeTab)?.icon} {tabs.find(t => t.id === activeTab)?.label}</h1>
            <span className="topbar-date">{new Date().toLocaleDateString("fr-FR", { weekday:"long", day:"numeric", month:"long", year:"numeric" })}</span>
          </div>
          <div className="topbar-right">
            <button className="tb-btn-geo" onClick={() => setShowMap(true)}>🗺️ Carte en direct</button>
            {activeTab === "vehicles" && (
              <button className="tb-btn-add" onClick={() => { setEditVehicle(null); setShowForm(true); }}>
                ➕ Ajouter un véhicule
              </button>
            )}
          </div>
        </header>

        {/* ---- DASHBOARD ---- */}
        {activeTab === "dashboard" && (
          <div className="admin-content">
            <div className="stats-grid">
              <div className="stat-card sc-orange">
                <div className="sc-icon">🚗</div>
                <div className="sc-data"><span>{stats.total}</span><label>Total véhicules</label></div>
              </div>
              <div className="stat-card sc-green">
                <div className="sc-icon">✅</div>
                <div className="sc-data"><span>{stats.disponible}</span><label>Disponibles</label></div>
              </div>
              <div className="stat-card sc-blue">
                <div className="sc-icon">🔑</div>
                <div className="sc-data"><span>{stats.enLocation}</span><label>En location</label></div>
              </div>
              <div className="stat-card sc-yellow">
                <div className="sc-icon">🔧</div>
                <div className="sc-data"><span>{stats.maintenance}</span><label>Maintenance</label></div>
              </div>
              <div className="stat-card sc-purple">
                <div className="sc-icon">💰</div>
                <div className="sc-data"><span>{stats.revenue.toLocaleString()} DA</span><label>Revenus totaux</label></div>
              </div>
              <div className="stat-card sc-teal">
                <div className="sc-icon">📅</div>
                <div className="sc-data"><span>{stats.reservations}</span><label>Réservations</label></div>
              </div>
            </div>

            {/* Recent reservations */}
            <div className="dash-section">
              <div className="ds-header">
                <h2>Réservations récentes</h2>
                <button onClick={() => setActiveTab("reservations")}>Voir tout →</button>
              </div>
              <div className="res-table">
                <div className="rt-head">
                  <span>ID</span><span>Client</span><span>Voiture</span><span>Période</span><span>Total</span><span>Statut</span>
                </div>
                {SAMPLE_RESERVATIONS.slice(0,3).map((r,i) => (
                  <div className="rt-row" key={i}>
                    <span className="rt-id">#{r.id}</span>
                    <span>{r.client}</span>
                    <span>{r.car}</span>
                    <span style={{fontSize:"0.78rem",color:"var(--adtext-2)"}}>{r.start} → {r.end}</span>
                    <span style={{color:"var(--orange)",fontWeight:700}}>{r.price.toLocaleString()} DA</span>
                    <span className="rt-status" style={{background:STATUS_BG[r.statut]||"rgba(136,136,136,0.1)",color:RES_COLOR[r.statut]||"#888",border:`1px solid ${RES_COLOR[r.statut]||"#888"}`}}>
                      {r.statut}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick access vehicles */}
            <div className="dash-section">
              <div className="ds-header">
                <h2>Véhicules récents</h2>
                <button onClick={() => setActiveTab("vehicles")}>Gérer →</button>
              </div>
              <div className="quick-vehicles">
                {vehicles.slice(0,4).map(v => (
                  <div className="qv-card" key={v.id}>
                    <img src={v.img} alt={v.name} />
                    <div className="qv-info">
                      <strong>{v.name}</strong>
                      <span>{v.price.toLocaleString()} DA/j</span>
                      <div className="qv-status" style={{color:STATUS_COLOR[v.status],background:STATUS_BG[v.status],border:`1px solid ${STATUS_COLOR[v.status]}`}}>
                        {v.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ---- VEHICLES ---- */}
        {activeTab === "vehicles" && (
          <div className="admin-content">
            <div className="vehicles-toolbar">
              <div className="vt-search">
                <span>⌕</span>
                <input placeholder="Rechercher un véhicule…" value={search} onChange={e => setSearch(e.target.value)} />
              </div>
              <div className="vt-filters">
                {["tous","disponible","en location","maintenance","indisponible"].map(s => (
                  <button key={s}
                    className={filterStatus === s ? "vf-filter active" : "vf-filter"}
                    onClick={() => setFilterStatus(s)}>
                    {s.charAt(0).toUpperCase()+s.slice(1)}
                  </button>
                ))}
              </div>
              <span className="vt-count">{filtered.length} véhicule{filtered.length > 1 ? "s" : ""}</span>
            </div>

            <div className="vehicles-grid">
              {filtered.length === 0 && <div className="empty-msg">Aucun véhicule trouvé.</div>}
              {filtered.map(v => (
                <div className="admin-veh-card" key={v.id}>
                  <div className="avc-img">
                    <img src={v.img} alt={v.name} />
                    <div className="avc-status" style={{background:STATUS_BG[v.status],color:STATUS_COLOR[v.status],border:`1px solid ${STATUS_COLOR[v.status]}`}}>
                      {v.status}
                    </div>
                    <div className="avc-id">#{v.id}</div>
                  </div>
                  <div className="avc-body">
                    <div className="avc-brand">{v.brand}</div>
                    <div className="avc-name">{v.name}</div>
                    <div className="avc-specs">
                      <span>⛽ {v.fuel}</span>
                      <span>👤 {v.seats}</span>
                      <span>📅 {v.year}</span>
                    </div>
                    <div className="avc-location">📍 {v.location}</div>
                    <div className="avc-price">{v.price.toLocaleString()} <small>DA/jour</small></div>
                    <div className="avc-actions">
                      <button className="avc-btn-edit" onClick={() => handleEdit(v)}>✏️ Modifier</button>
                      <button className="avc-btn-del" onClick={() => setDeleteConfirm(v.id)}>🗑️ Supprimer</button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Ajouter card */}
              <div className="admin-veh-card add-card" onClick={() => { setEditVehicle(null); setShowForm(true); }}>
                <div className="add-card-inner">
                  <div className="add-card-plus">+</div>
                  <span>Ajouter un véhicule</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ---- RESERVATIONS ---- */}
        {activeTab === "reservations" && (
          <div className="admin-content">
            <div className="res-table full-res">
              <div className="rt-head">
                <span>ID</span><span>Client</span><span>Voiture</span><span>Date début</span><span>Date fin</span><span>Total</span><span>Statut</span><span>Actions</span>
              </div>
              {SAMPLE_RESERVATIONS.map((r,i) => (
                <div className="rt-row" key={i}>
                  <span className="rt-id">#{r.id}</span>
                  <span>{r.client}</span>
                  <span>{r.car}</span>
                  <span style={{fontSize:"0.78rem"}}>{r.start}</span>
                  <span style={{fontSize:"0.78rem"}}>{r.end}</span>
                  <span style={{color:"var(--orange)",fontWeight:700}}>{r.price.toLocaleString()} DA</span>
                  <span className="rt-status" style={{background:STATUS_BG[r.statut]||"rgba(136,136,136,0.1)",color:RES_COLOR[r.statut]||"#888",border:`1px solid ${RES_COLOR[r.statut]||"#888"}`}}>
                    {r.statut}
                  </span>
                  <div className="rt-actions">
                    <button title="Confirmer" style={{color:"#22c55e"}}>✅</button>
                    <button title="Annuler" style={{color:"#ef4444"}}>❌</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ---- GEOLOC (shortcut) ---- */}
        {activeTab === "geoloc" && (
          <div className="admin-content geoloc-page">
            <div className="geo-page-info">
              <h2>🗺️ Géolocalisation en temps réel</h2>
              <p>Suivez la position de chaque véhicule sur la carte interactive.</p>
              <button className="tb-btn-geo big" onClick={() => setShowMap(true)}>
                Ouvrir la carte complète →
              </button>
            </div>
            <div className="geo-mini-list">
              {vehicles.map(v => (
                <div className="geo-mini-row" key={v.id}>
                  <img src={v.img} alt={v.name} />
                  <div>
                    <strong>{v.name}</strong>
                    <span>📍 {v.location} · Lat: {v.lat.toFixed(4)}, Lng: {v.lng.toFixed(4)}</span>
                  </div>
                  <div className="gm-status" style={{background:STATUS_BG[v.status],color:STATUS_COLOR[v.status],border:`1px solid ${STATUS_COLOR[v.status]}`}}>
                    {v.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}