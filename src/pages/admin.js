import { useState, createContext, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Admin.css";
import logoLight from "../assets/logo-black.png";
import logoDark from "../assets/logo-white.png";

// ─────────────────────────────────────────────────────────────────────────────
// THEME CONTEXT
// ─────────────────────────────────────────────────────────────────────────────
const ThemeCtx = createContext(null);
function ThemeProvider({ children }) {
  const [mode, setMode] = useState(
    document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark"
  );
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", mode);
  }, [mode]);
  return (
    <ThemeCtx.Provider value={{ mode, toggle: () => setMode(m => m === "dark" ? "light" : "dark") }}>
      {children}
    </ThemeCtx.Provider>
  );
}
const useTheme = () => useContext(ThemeCtx);

// ─────────────────────────────────────────────────────────────────────────────
// CONSTANTS
// ─────────────────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { id: "dashboard",   label: "Dashboard",    icon: "⬡" },
  { id: "vehicles",    label: "Véhicules",    icon: "🚗" },
  { id: "contracts",   label: "Contrats",     icon: "📋" },
  { id: "clients",     label: "Clients",      icon: "👥" },
  { id: "maintenance", label: "Maintenance",  icon: "🔧" },
  { id: "reports",     label: "Rapports",     icon: "📊" },
];

const VEHICLE_STATUS = {
  available:   { label: "Disponible",  color: "success" },
  rented:      { label: "En location", color: "accent"  },
  maintenance: { label: "Maintenance", color: "warning" },
  inactive:    { label: "Inactif",     color: "muted"   },
};
const CONTRACT_STATUS = {
  active:    { label: "Actif",       color: "success" },
  pending:   { label: "En attente",  color: "warning" },
  closed:    { label: "Clôturé",     color: "muted"   },
  cancelled: { label: "Annulé",      color: "danger"  },
};
const MAINTENANCE_STATUS = {
  scheduled: { label: "Planifiée",  color: "info"    },
  ongoing:   { label: "En cours",   color: "warning" },
  done:      { label: "Terminée",   color: "success" },
};
const MAINTENANCE_TYPES = ["Révision","Pneus","Freins","Carrosserie","Moteur","Électricité","Climatisation","Autre"];

const MOCK_VEHICLES = [
  { id:"V001", brand:"Renault",  model:"Clio V",      year:2022, plate:"16-001-AA", status:"available",   km:24000, fuel:"Essence", category:"Citadine", dailyRate:3500 },
  { id:"V002", brand:"Peugeot",  model:"308",          year:2021, plate:"16-002-BB", status:"rented",      km:51000, fuel:"Diesel",  category:"Berline",  dailyRate:4500 },
  { id:"V003", brand:"Dacia",    model:"Duster",       year:2023, plate:"16-003-CC", status:"available",   km:8000,  fuel:"Diesel",  category:"SUV",      dailyRate:5500 },
  { id:"V004", brand:"Toyota",   model:"Corolla",      year:2022, plate:"16-004-DD", status:"maintenance", km:62000, fuel:"Hybride", category:"Berline",  dailyRate:5000 },
  { id:"V005", brand:"Hyundai",  model:"Tucson",       year:2023, plate:"16-005-EE", status:"available",   km:12000, fuel:"Diesel",  category:"SUV",      dailyRate:6000 },
  { id:"V006", brand:"Kia",      model:"Sportage",     year:2021, plate:"16-006-FF", status:"rented",      km:44000, fuel:"Essence", category:"SUV",      dailyRate:5800 },
  { id:"V007", brand:"Renault",  model:"Megane",       year:2020, plate:"16-007-GG", status:"inactive",    km:88000, fuel:"Diesel",  category:"Berline",  dailyRate:4000 },
  { id:"V008", brand:"Ford",     model:"Focus",        year:2022, plate:"16-008-HH", status:"available",   km:19000, fuel:"Essence", category:"Berline",  dailyRate:4200 },
];
const MOCK_CLIENTS = [
  { id:"C001", firstName:"Amine",   lastName:"Bensalem", phone:"0551234567", email:"amine@email.com",   city:"Alger",      totalContracts:5, balance:0    },
  { id:"C002", firstName:"Nadia",   lastName:"Hamidi",   phone:"0661234567", email:"nadia@email.com",   city:"Oran",       totalContracts:2, balance:0    },
  { id:"C003", firstName:"Yacine",  lastName:"Khelifa",  phone:"0771234567", email:"yacine@email.com",  city:"Blida",      totalContracts:8, balance:5000 },
  { id:"C004", firstName:"Samira",  lastName:"Aoufi",    phone:"0551112233", email:"samira@email.com",  city:"Tizi Ouzou", totalContracts:1, balance:0    },
  { id:"C005", firstName:"Raouf",   lastName:"Meziane",  phone:"0661112233", email:"raouf@email.com",   city:"Alger",      totalContracts:3, balance:0    },
  { id:"C006", firstName:"Djamila", lastName:"Oukaci",   phone:"0771112233", email:"djamila@email.com", city:"Béjaïa",     totalContracts:4, balance:2000 },
];
const MOCK_CONTRACTS = [
  { id:"CTR001", clientId:"C001", vehicleId:"V002", startDate:"2025-04-15", endDate:"2025-04-22", totalAmount:31500, status:"active",    deposit:10000 },
  { id:"CTR002", clientId:"C003", vehicleId:"V006", startDate:"2025-04-18", endDate:"2025-04-25", totalAmount:40600, status:"active",    deposit:15000 },
  { id:"CTR003", clientId:"C002", vehicleId:"V001", startDate:"2025-04-10", endDate:"2025-04-14", totalAmount:14000, status:"closed",    deposit:10000 },
  { id:"CTR004", clientId:"C005", vehicleId:"V003", startDate:"2025-04-25", endDate:"2025-05-02", totalAmount:38500, status:"pending",   deposit:15000 },
  { id:"CTR005", clientId:"C006", vehicleId:"V008", startDate:"2025-04-05", endDate:"2025-04-09", totalAmount:16800, status:"closed",    deposit:10000 },
  { id:"CTR006", clientId:"C004", vehicleId:"V005", startDate:"2025-04-28", endDate:"2025-05-05", totalAmount:42000, status:"pending",   deposit:15000 },
];
const MOCK_MAINTENANCE = [
  { id:"M001", vehicleId:"V004", type:"Révision",   description:"Vidange + filtres",           scheduledDate:"2025-04-20", status:"ongoing",   cost:8500  },
  { id:"M002", vehicleId:"V001", type:"Pneus",      description:"Remplacement 4 pneus",        scheduledDate:"2025-05-05", status:"scheduled", cost:18000 },
  { id:"M003", vehicleId:"V007", type:"Freins",     description:"Disques et plaquettes AV",    scheduledDate:"2025-04-15", status:"done",      cost:12000 },
  { id:"M004", vehicleId:"V003", type:"Révision",   description:"Vidange 15 000 km",           scheduledDate:"2025-05-10", status:"scheduled", cost:6000  },
  { id:"M005", vehicleId:"V006", type:"Carrosserie",description:"Réparation bosse portière",   scheduledDate:"2025-04-18", status:"done",      cost:22000 },
];
const CHART_DATA = [
  { month:"Nov", revenue:95000  },
  { month:"Déc", revenue:112000 },
  { month:"Jan", revenue:88000  },
  { month:"Fév", revenue:134000 },
  { month:"Mar", revenue:162000 },
  { month:"Avr", revenue:185400 },
];

// ─────────────────────────────────────────────────────────────────────────────
// UI PRIMITIVES
// ─────────────────────────────────────────────────────────────────────────────
function Badge({ color = "muted", children }) {
  const colorMap = {
    success: { bg: "rgba(34,197,94,0.12)",   tx: "#22c55e", bd: "rgba(34,197,94,0.3)"   },
    warning: { bg: "rgba(234,179,8,0.12)",   tx: "#eab308", bd: "rgba(234,179,8,0.3)"   },
    danger:  { bg: "rgba(239,68,68,0.12)",   tx: "#ef4444", bd: "rgba(239,68,68,0.3)"   },
    accent:  { bg: "rgba(255,126,32,0.12)",  tx: "#ff7e20", bd: "rgba(255,126,32,0.3)"  },
    info:    { bg: "rgba(59,130,246,0.12)",  tx: "#3b82f6", bd: "rgba(59,130,246,0.3)"  },
    muted:   { bg: "rgba(136,136,136,0.12)", tx: "#888888", bd: "rgba(136,136,136,0.25)"},
  };
  const s = colorMap[color] || colorMap.muted;
  return (
    <span className="adm-badge" style={{ background: s.bg, color: s.tx, border: `1px solid ${s.bd}` }}>
      <span className="adm-badge-dot" style={{ background: s.tx }} />
      {children}
    </span>
  );
}

function Card({ children, className = "", style = {} }) {
  return <div className={`adm-card ${className}`} style={style}>{children}</div>;
}

function Btn({ children, variant = "primary", onClick, className = "", small = false, disabled = false }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`adm-btn adm-btn-${variant}${small ? " adm-btn-sm" : ""} ${className}`}
    >
      {children}
    </button>
  );
}

function Inp({ value, onChange, placeholder, type = "text", style = {} }) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="adm-input"
      style={style}
    />
  );
}

function Sel({ value, onChange, children, style = {} }) {
  return (
    <select value={value} onChange={onChange} className="adm-select" style={style}>
      {children}
    </select>
  );
}

function Lbl({ children }) {
  return <label className="adm-label">{children}</label>;
}

function SearchBar({ value, onChange, placeholder }) {
  return (
    <div className="adm-search-wrap">
      <span className="adm-search-icon">⌕</span>
      <Inp value={value} onChange={onChange} placeholder={placeholder || "Rechercher…"} style={{ paddingLeft: 36 }} />
    </div>
  );
}

function StatCard({ label, value, sub, accent = false, icon, trend }) {
  return (
    <Card className={`adm-stat-card${accent ? " adm-stat-accent" : ""}`}>
      {accent && <div className="adm-stat-bar" />}
      <div className="adm-stat-inner">
        <div>
          <div className="adm-stat-label">{label}</div>
          <div className={`adm-stat-value${accent ? " adm-stat-orange" : ""}`}>{value}</div>
          {sub && <div className="adm-stat-sub">{sub}</div>}
          {trend && <div className="adm-stat-trend">{trend}</div>}
        </div>
        {icon && <div className="adm-stat-icon">{icon}</div>}
      </div>
    </Card>
  );
}

function PageHeader({ title, sub, action }) {
  return (
    <div className="adm-page-header">
      <div>
        <h2 className="adm-page-title">{title}</h2>
        {sub && <p className="adm-page-sub">{sub}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}

function Table({ columns, data, onRowClick }) {
  return (
    <div className="adm-table-wrap">
      <table className="adm-table">
        <thead>
          <tr>
            {columns.map(c => (
              <th key={c.key + (c.label || "")} className="adm-th" style={{ textAlign: c.align || "left" }}>
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="adm-td-empty">Aucun résultat</td>
            </tr>
          )}
          {data.map((row, i) => (
            <tr
              key={row.id || i}
              className={`adm-tr${onRowClick ? " adm-tr-click" : ""}`}
              onClick={() => onRowClick && onRowClick(row)}
            >
              {columns.map(c => (
                <td key={c.key + (c.label || "")} className="adm-td" style={{ textAlign: c.align || "left" }}>
                  {c.render ? c.render(row[c.key], row) : row[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Modal({ open, onClose, title, children, width = 540 }) {
  useEffect(() => {
    const fn = e => { if (e.key === "Escape") onClose(); };
    if (open) window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="adm-modal-overlay" onClick={onClose}>
      <div
        className="adm-modal"
        style={{ maxWidth: width }}
        onClick={e => e.stopPropagation()}
      >
        <div className="adm-modal-header">
          <span className="adm-modal-title">{title}</span>
          <button className="adm-modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="adm-modal-body">{children}</div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SIDEBAR
// ─────────────────────────────────────────────────────────────────────────────
function Sidebar({ activePage, onNavigate }) {
  const { mode } = useTheme();
  const navigate = useNavigate();
  const logo = mode === "dark" ? logoDark : logoLight;

  return (
    <aside className="adm-sidebar">
      <div className="adm-sidebar-brand">
        <img src={logo} alt="CARLOC" className="adm-sidebar-logo" />
        <div className="adm-sidebar-brand-info">
          <span className="adm-sidebar-brand-name">FleetAdmin</span>
          <span className="adm-sidebar-brand-sub">Panneau administrateur</span>
        </div>
      </div>

      <nav className="adm-nav">
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`adm-nav-item${activePage === item.id ? " adm-nav-active" : ""}`}
          >
            <span className="adm-nav-icon">{item.icon}</span>
            <span>{item.label}</span>
            {activePage === item.id && <span className="adm-nav-dot" />}
          </button>
        ))}
      </nav>

      <div className="adm-sidebar-footer">
        <div className="adm-sidebar-user">
          <div className="adm-sidebar-avatar">A</div>
          <div>
            <div className="adm-sidebar-username">Administrateur</div>
            <div className="adm-sidebar-email">admin@gmail.com</div>
          </div>
        </div>
        <button className="adm-logout-btn" onClick={() => navigate("/login")}>
          ⎋ Déconnexion
        </button>
      </div>
    </aside>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// TOPBAR
// ─────────────────────────────────────────────────────────────────────────────
function Topbar({ activePage }) {
  const { mode, toggle } = useTheme();
  const navigate = useNavigate();
  const [notif, setNotif] = useState(true);
  const label = NAV_ITEMS.find(n => n.id === activePage)?.label || "Dashboard";

  return (
    <header className="adm-topbar">
      <div className="adm-topbar-left">
        <span className="adm-breadcrumb-root">CARLOC Admin</span>
        <span className="adm-breadcrumb-sep">›</span>
        <span className="adm-breadcrumb-page">{label}</span>
      </div>
      <div className="adm-topbar-right">
        <span className="adm-topbar-date">
          {new Date().toLocaleDateString("fr-DZ", { weekday: "short", day: "numeric", month: "long", year: "numeric" })}
        </span>
        <button className="adm-icon-btn" onClick={toggle} title="Thème">
          {mode === "dark" ? "☀" : "☾"}
        </button>
        <button className="adm-icon-btn adm-notif-btn" onClick={() => setNotif(false)}>
          🔔
          {notif && <span className="adm-notif-dot" />}
        </button>
        <button className="adm-icon-btn" onClick={() => navigate("/")} title="Accueil client">
          🏠
        </button>
      </div>
    </header>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// DASHBOARD PAGE
// ─────────────────────────────────────────────────────────────────────────────
function DashboardPage({ onNavigate }) {
  const max = Math.max(...CHART_DATA.map(d => d.revenue));
  const summary = {
    available:   MOCK_VEHICLES.filter(v => v.status === "available").length,
    rented:      MOCK_VEHICLES.filter(v => v.status === "rented").length,
    maintenance: MOCK_VEHICLES.filter(v => v.status === "maintenance").length,
    inactive:    MOCK_VEHICLES.filter(v => v.status === "inactive").length,
  };
  const colorMap = { success: "#22c55e", accent: "#ff7e20", warning: "#eab308", muted: "#888" };

  return (
    <div className="adm-page">
      <PageHeader title="Dashboard" sub="Bonjour 👋 — vue d'ensemble de votre flotte CARLOC" />

      <div className="adm-stats-grid">
        <StatCard label="Véhicules disponibles" value={summary.available} sub={`/ ${MOCK_VEHICLES.length} au total`} icon="🚗" accent trend="↑ prêts à louer" />
        <StatCard label="Contrats actifs" value={MOCK_CONTRACTS.filter(c => c.status === "active").length} sub="2 en attente" icon="📋" />
        <StatCard label="Clients inscrits" value={MOCK_CLIENTS.length} sub="base clientèle" icon="👥" />
        <StatCard label="Maintenance" value={MOCK_MAINTENANCE.filter(m => m.status !== "done").length} sub="interventions ouvertes" icon="🔧" />
      </div>

      <div className="adm-dash-row">
        <Card className="adm-chart-card">
          <div className="adm-chart-header">
            <div>
              <div className="adm-chart-label">Revenus mensuels</div>
              <div className="adm-chart-value">185 400 DA</div>
            </div>
            <Badge color="success">+14.4% ce mois</Badge>
          </div>
          <div className="adm-bars">
            {CHART_DATA.map((d, i) => {
              const h = Math.round((d.revenue / max) * 100);
              const isLast = i === CHART_DATA.length - 1;
              return (
                <div key={d.month} className="adm-bar-col">
                  <div
                    className="adm-bar"
                    style={{
                      height: h,
                      background: isLast ? "#ff7e20" : "rgba(255,126,32,0.25)",
                      border: isLast ? "none" : "1px solid rgba(255,126,32,0.3)",
                    }}
                  />
                  <span className="adm-bar-label">{d.month}</span>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="adm-fleet-card">
          <div className="adm-section-label">État de la flotte</div>
          {Object.entries(summary).map(([key, count]) => {
            const info = VEHICLE_STATUS[key];
            const color = colorMap[info.color];
            const pct = Math.round((count / MOCK_VEHICLES.length) * 100);
            return (
              <div key={key} className="adm-fleet-row">
                <div className="adm-fleet-row-top">
                  <span>{info.label}</span>
                  <span style={{ color }}>{count} <span className="adm-muted">({pct}%)</span></span>
                </div>
                <div className="adm-progress-bg">
                  <div className="adm-progress-fill" style={{ width: `${pct}%`, background: color }} />
                </div>
              </div>
            );
          })}
        </Card>
      </div>

      <Card>
        <div className="adm-section-header">
          <span className="adm-section-title">Contrats récents</span>
          <button className="adm-link-btn" onClick={() => onNavigate("contracts")}>Voir tout →</button>
        </div>
        {MOCK_CONTRACTS.slice(0, 4).map(c => {
          const client  = MOCK_CLIENTS.find(cl => cl.id === c.clientId);
          const vehicle = MOCK_VEHICLES.find(v => v.id === c.vehicleId);
          const status  = CONTRACT_STATUS[c.status];
          return (
            <div key={c.id} className="adm-recent-row">
              <div className="adm-recent-avatar">
                {client?.firstName[0]}{client?.lastName[0]}
              </div>
              <div className="adm-recent-info">
                <div className="adm-recent-name">{client?.firstName} {client?.lastName}</div>
                <div className="adm-recent-sub">{vehicle?.brand} {vehicle?.model} · {c.id}</div>
              </div>
              <div className="adm-recent-right">
                <span className="adm-recent-amount">{c.totalAmount.toLocaleString("fr-DZ")} DA</span>
                <Badge color={status.color}>{status.label}</Badge>
              </div>
            </div>
          );
        })}
      </Card>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// VEHICLES PAGE
// ─────────────────────────────────────────────────────────────────────────────
function VehiclesPage() {
  const [vehicles, setVehicles]     = useState(MOCK_VEHICLES);
  const [search, setSearch]         = useState("");
  const [filterStatus, setFilter]   = useState("all");
  const [modalOpen, setModalOpen]   = useState(false);
  const [editId, setEditId]         = useState(null);
  const [delId, setDelId]           = useState(null);
  const [form, setForm] = useState({
    brand:"", model:"", year:2024, plate:"", fuel:"Diesel",
    category:"Berline", km:0, dailyRate:0, status:"available",
  });

  const filtered = vehicles.filter(v => {
    const q = search.toLowerCase();
    return (
      (!q || [v.brand, v.model, v.plate, v.id].some(f => f.toLowerCase().includes(q))) &&
      (filterStatus === "all" || v.status === filterStatus)
    );
  });

  const openAdd = () => {
    setForm({ brand:"", model:"", year:2024, plate:"", fuel:"Diesel", category:"Berline", km:0, dailyRate:0, status:"available" });
    setEditId(null); setModalOpen(true);
  };
  const openEdit = v => { setForm({ ...v }); setEditId(v.id); setModalOpen(true); };
  const save = () => {
    if (editId) setVehicles(vs => vs.map(v => v.id === editId ? { ...v, ...form } : v));
    else { const id = `V${String(vehicles.length + 1).padStart(3, "0")}`; setVehicles(vs => [...vs, { ...form, id }]); }
    setModalOpen(false);
  };
  const del = id => { setVehicles(vs => vs.filter(v => v.id !== id)); setDelId(null); };

  const cols = [
    { key:"id",        label:"ID",             render: v => <span className="adm-mono">{v}</span> },
    { key:"brand",     label:"Véhicule",       render: (_, r) => <div><div className="adm-bold">{r.brand} {r.model}</div><div className="adm-sub-text">{r.year} · {r.fuel}</div></div> },
    { key:"plate",     label:"Immatriculation",render: v => <span className="adm-plate">{v}</span> },
    { key:"category",  label:"Catégorie" },
    { key:"km",        label:"Km",             align:"right", render: v => `${v.toLocaleString("fr-DZ")} km` },
    { key:"dailyRate", label:"Tarif/j",        align:"right", render: v => <span className="adm-price-cell">{v.toLocaleString("fr-DZ")} DA</span> },
    { key:"status",    label:"Statut",         render: v => { const s = VEHICLE_STATUS[v]; return <Badge color={s.color}>{s.label}</Badge>; } },
    { key:"id",        label:"",               render: (_, r) => (
      <div className="adm-actions-cell">
        <Btn small variant="ghost" onClick={e => { e.stopPropagation(); openEdit(r); }}>✎</Btn>
        <Btn small variant="danger" onClick={e => { e.stopPropagation(); setDelId(r.id); }}>✕</Btn>
      </div>
    )},
  ];

  return (
    <div className="adm-page">
      <PageHeader title="Véhicules" sub={`${vehicles.length} véhicules dans la flotte`} action={<Btn onClick={openAdd}>+ Ajouter</Btn>} />

      <div className="adm-toolbar">
        <SearchBar value={search} onChange={e => setSearch(e.target.value)} placeholder="Marque, modèle, immatriculation…" />
        <Sel value={filterStatus} onChange={e => setFilter(e.target.value)}>
          <option value="all">Tous les statuts</option>
          {Object.entries(VEHICLE_STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </Sel>
        <div className="adm-filter-pills">
          {Object.entries(VEHICLE_STATUS).map(([k, v]) => {
            const count = vehicles.filter(ve => ve.status === k).length;
            return (
              <button
                key={k}
                onClick={() => setFilter(filterStatus === k ? "all" : k)}
                className={`adm-filter-pill${filterStatus === k ? " active" : ""}`}
              >
                {v.label} <strong>{count}</strong>
              </button>
            );
          })}
        </div>
      </div>

      <Card style={{ padding: 0 }}>
        <Table columns={cols} data={filtered} onRowClick={openEdit} />
      </Card>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editId ? "Modifier le véhicule" : "Ajouter un véhicule"} width={560}>
        <div className="adm-form-grid">
          {[["Marque","brand"],["Modèle","model"],["Année","year","number"],["Immatriculation","plate"],["Kilométrage","km","number"],["Tarif/jour (DA)","dailyRate","number"]].map(([l, k, tp]) => (
            <div key={k}>
              <Lbl>{l}</Lbl>
              <Inp value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: tp === "number" ? Number(e.target.value) : e.target.value }))} placeholder={l} type={tp || "text"} />
            </div>
          ))}
          <div><Lbl>Carburant</Lbl><Sel value={form.fuel} onChange={e => setForm(f => ({ ...f, fuel: e.target.value }))} style={{ width:"100%" }}>{["Essence","Diesel","Hybride","Électrique"].map(f => <option key={f}>{f}</option>)}</Sel></div>
          <div><Lbl>Catégorie</Lbl><Sel value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} style={{ width:"100%" }}>{["Citadine","Berline","SUV","Utilitaire","Luxe"].map(c => <option key={c}>{c}</option>)}</Sel></div>
          <div className="adm-form-full"><Lbl>Statut</Lbl><Sel value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))} style={{ width:"100%" }}>{Object.entries(VEHICLE_STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</Sel></div>
        </div>
        <div className="adm-modal-footer">
          <Btn variant="ghost" onClick={() => setModalOpen(false)}>Annuler</Btn>
          <Btn onClick={save}>{editId ? "Enregistrer" : "Ajouter"}</Btn>
        </div>
      </Modal>

      <Modal open={!!delId} onClose={() => setDelId(null)} title="Supprimer le véhicule" width={380}>
        <p className="adm-confirm-text">Cette action est irréversible. Le véhicule sera définitivement supprimé.</p>
        <div className="adm-modal-footer">
          <Btn variant="ghost" onClick={() => setDelId(null)}>Annuler</Btn>
          <Btn variant="danger" onClick={() => del(delId)}>Supprimer</Btn>
        </div>
      </Modal>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CONTRACTS PAGE
// ─────────────────────────────────────────────────────────────────────────────
function calcTotal(vehicleId, start, end, vehicles) {
  const v = vehicles.find(v => v.id === vehicleId);
  if (!v || !start || !end) return 0;
  const d = Math.max(1, Math.round((new Date(end) - new Date(start)) / 86400000));
  return d * v.dailyRate;
}

function ContractsPage() {
  const [contracts, setContracts] = useState(MOCK_CONTRACTS);
  const [vehicles]                = useState(MOCK_VEHICLES);
  const [clients]                 = useState(MOCK_CLIENTS);
  const [search, setSearch]       = useState("");
  const [filterStatus, setFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId]       = useState(null);
  const [viewC, setViewC]         = useState(null);
  const [delId, setDelId]         = useState(null);
  const [form, setForm] = useState({ clientId:"", vehicleId:"", startDate:"", endDate:"", deposit:0, status:"pending" });

  const filtered = contracts.filter(c => {
    const cl = clients.find(x => x.id === c.clientId);
    const vh = vehicles.find(x => x.id === c.vehicleId);
    const q = search.toLowerCase();
    return (
      (!q || [c.id, cl?.firstName, cl?.lastName, vh?.brand, vh?.model, vh?.plate].filter(Boolean).some(f => f.toLowerCase().includes(q))) &&
      (filterStatus === "all" || c.status === filterStatus)
    );
  });

  const openAdd = () => { setForm({ clientId:"", vehicleId:"", startDate:"", endDate:"", deposit:0, status:"pending" }); setEditId(null); setModalOpen(true); };
  const openEdit = c => { setForm({ ...c }); setEditId(c.id); setModalOpen(true); };
  const save = () => {
    const total = calcTotal(form.vehicleId, form.startDate, form.endDate, vehicles);
    if (editId) setContracts(cs => cs.map(c => c.id === editId ? { ...c, ...form, totalAmount: total } : c));
    else { const id = `CTR${String(contracts.length + 1).padStart(3, "0")}`; setContracts(cs => [...cs, { ...form, id, totalAmount: total }]); }
    setModalOpen(false);
  };
  const del = id => { setContracts(cs => cs.filter(c => c.id !== id)); setDelId(null); };

  const previewTotal = calcTotal(form.vehicleId, form.startDate, form.endDate, vehicles);
  const days = form.startDate && form.endDate ? Math.max(0, Math.round((new Date(form.endDate) - new Date(form.startDate)) / 86400000)) : 0;

  const stats = {
    active:  contracts.filter(c => c.status === "active").length,
    pending: contracts.filter(c => c.status === "pending").length,
    total:   contracts.filter(c => c.status !== "cancelled").reduce((s, c) => s + c.totalAmount, 0),
  };

  const cols = [
    { key:"id",          label:"N° Contrat",  render: v => <span className="adm-mono">{v}</span> },
    { key:"clientId",    label:"Client",      render: v => { const c = clients.find(cl => cl.id === v); return c ? <div className="adm-client-cell"><div className="adm-mini-avatar">{c.firstName[0]}{c.lastName[0]}</div><span className="adm-bold">{c.firstName} {c.lastName}</span></div> : v; } },
    { key:"vehicleId",   label:"Véhicule",    render: v => { const vh = vehicles.find(x => x.id === v); return vh ? <div><div className="adm-bold">{vh.brand} {vh.model}</div><div className="adm-mono adm-sub-text">{vh.plate}</div></div> : v; } },
    { key:"startDate",   label:"Début",       render: v => new Date(v).toLocaleDateString("fr-DZ") },
    { key:"endDate",     label:"Fin",         render: v => new Date(v).toLocaleDateString("fr-DZ") },
    { key:"totalAmount", label:"Montant",     align:"right", render: v => <span className="adm-price-cell">{v.toLocaleString("fr-DZ")} DA</span> },
    { key:"status",      label:"Statut",      render: v => { const s = CONTRACT_STATUS[v]; return <Badge color={s.color}>{s.label}</Badge>; } },
    { key:"id",          label:"",            render: (_, r) => (
      <div className="adm-actions-cell">
        <Btn small variant="ghost" onClick={e => { e.stopPropagation(); setViewC(r); }}>👁</Btn>
        <Btn small variant="ghost" onClick={e => { e.stopPropagation(); openEdit(r); }}>✎</Btn>
        <Btn small variant="danger" onClick={e => { e.stopPropagation(); setDelId(r.id); }}>✕</Btn>
      </div>
    )},
  ];

  return (
    <div className="adm-page">
      <PageHeader title="Contrats" sub={`${contracts.length} contrats au total`} action={<Btn onClick={openAdd}>+ Nouveau contrat</Btn>} />

      <div className="adm-stats-grid adm-stats-3">
        <StatCard label="Contrats actifs"  value={stats.active}  icon="📋" accent />
        <StatCard label="En attente"       value={stats.pending} icon="⏳" />
        <StatCard label="Revenus totaux"   value={`${(stats.total / 1000).toFixed(0)}K DA`} icon="💰" />
      </div>

      <div className="adm-toolbar">
        <SearchBar value={search} onChange={e => setSearch(e.target.value)} placeholder="Client, véhicule, N° contrat…" />
        <Sel value={filterStatus} onChange={e => setFilter(e.target.value)}>
          <option value="all">Tous les statuts</option>
          {Object.entries(CONTRACT_STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </Sel>
      </div>

      <Card style={{ padding: 0 }}><Table columns={cols} data={filtered} onRowClick={r => setViewC(r)} /></Card>

      {/* VIEW MODAL */}
      <Modal open={!!viewC} onClose={() => setViewC(null)} title={`Contrat ${viewC?.id}`} width={500}>
        {viewC && (() => {
          const cl = clients.find(c => c.id === viewC.clientId);
          const vh = vehicles.find(v => v.id === viewC.vehicleId);
          const st = CONTRACT_STATUS[viewC.status];
          const d = Math.max(1, Math.round((new Date(viewC.endDate) - new Date(viewC.startDate)) / 86400000));
          return (
            <div>
              <div className="adm-view-top"><Badge color={st.color}>{st.label}</Badge><span className="adm-mono adm-sub-text">{viewC.id}</span></div>
              {[["Client",`${cl?.firstName} ${cl?.lastName}`],["Téléphone",cl?.phone],["Véhicule",`${vh?.brand} ${vh?.model}`],["Immatriculation",vh?.plate],["Période",`${new Date(viewC.startDate).toLocaleDateString("fr-DZ")} → ${new Date(viewC.endDate).toLocaleDateString("fr-DZ")}`],["Durée",`${d} jour${d > 1 ? "s" : ""}`],["Caution",`${viewC.deposit.toLocaleString("fr-DZ")} DA`],["Montant total",`${viewC.totalAmount.toLocaleString("fr-DZ")} DA`]].map(([l, v]) => (
                <div key={l} className="adm-detail-row"><span className="adm-detail-label">{l}</span><span className="adm-detail-value">{v}</span></div>
              ))}
              <div className="adm-modal-footer">
                <Btn variant="ghost" onClick={() => { setViewC(null); openEdit(viewC); }}>✎ Modifier</Btn>
                <Btn variant="ghost" onClick={() => setViewC(null)}>Fermer</Btn>
              </div>
            </div>
          );
        })()}
      </Modal>

      {/* EDIT/ADD MODAL */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editId ? "Modifier le contrat" : "Nouveau contrat"} width={520}>
        <div className="adm-form-grid">
          <div className="adm-form-full"><Lbl>Client</Lbl><Sel value={form.clientId} onChange={e => setForm(f => ({ ...f, clientId: e.target.value }))} style={{ width:"100%" }}><option value="">-- Sélectionner --</option>{clients.map(c => <option key={c.id} value={c.id}>{c.firstName} {c.lastName}</option>)}</Sel></div>
          <div className="adm-form-full"><Lbl>Véhicule</Lbl><Sel value={form.vehicleId} onChange={e => setForm(f => ({ ...f, vehicleId: e.target.value }))} style={{ width:"100%" }}><option value="">-- Sélectionner --</option>{vehicles.filter(v => v.status === "available" || v.id === form.vehicleId).map(v => <option key={v.id} value={v.id}>{v.brand} {v.model} ({v.plate}) — {v.dailyRate.toLocaleString("fr-DZ")} DA/j</option>)}</Sel></div>
          <div><Lbl>Date de début</Lbl><Inp type="date" value={form.startDate} onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))} /></div>
          <div><Lbl>Date de fin</Lbl><Inp type="date" value={form.endDate} onChange={e => setForm(f => ({ ...f, endDate: e.target.value }))} /></div>
          <div><Lbl>Caution (DA)</Lbl><Inp value={form.deposit} onChange={e => setForm(f => ({ ...f, deposit: Number(e.target.value) }))} placeholder="0" /></div>
          <div><Lbl>Statut</Lbl><Sel value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))} style={{ width:"100%" }}>{Object.entries(CONTRACT_STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</Sel></div>
        </div>
        {previewTotal > 0 && (
          <div className="adm-total-preview">
            <span>{days} jour{days > 1 ? "s" : ""} × tarif journalier</span>
            <span className="adm-total-preview-value">{previewTotal.toLocaleString("fr-DZ")} DA</span>
          </div>
        )}
        <div className="adm-modal-footer">
          <Btn variant="ghost" onClick={() => setModalOpen(false)}>Annuler</Btn>
          <Btn onClick={save}>{editId ? "Enregistrer" : "Créer"}</Btn>
        </div>
      </Modal>

      <Modal open={!!delId} onClose={() => setDelId(null)} title="Supprimer le contrat" width={360}>
        <p className="adm-confirm-text">Cette action est irréversible.</p>
        <div className="adm-modal-footer">
          <Btn variant="ghost" onClick={() => setDelId(null)}>Annuler</Btn>
          <Btn variant="danger" onClick={() => del(delId)}>Supprimer</Btn>
        </div>
      </Modal>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CLIENTS PAGE
// ─────────────────────────────────────────────────────────────────────────────
function ClientsPage() {
  const [clients, setClients]     = useState(MOCK_CLIENTS);
  const [search, setSearch]       = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId]       = useState(null);
  const [viewCl, setViewCl]       = useState(null);
  const [delId, setDelId]         = useState(null);
  const [form, setForm] = useState({ firstName:"", lastName:"", phone:"", email:"", city:"" });

  const filtered = clients.filter(c => {
    const q = search.toLowerCase();
    return !q || [c.firstName, c.lastName, c.phone, c.email, c.city, c.id].some(f => f?.toLowerCase().includes(q));
  });

  const openAdd  = () => { setForm({ firstName:"", lastName:"", phone:"", email:"", city:"" }); setEditId(null); setModalOpen(true); };
  const openEdit = c => { setForm({ ...c }); setEditId(c.id); setModalOpen(true); };
  const save = () => {
    if (editId) setClients(cs => cs.map(c => c.id === editId ? { ...c, ...form } : c));
    else { const id = `C${String(clients.length + 1).padStart(3, "0")}`; setClients(cs => [...cs, { ...form, id, totalContracts: 0, balance: 0 }]); }
    setModalOpen(false);
  };
  const del = id => { setClients(cs => cs.filter(c => c.id !== id)); setDelId(null); };
  const getContracts = id => MOCK_CONTRACTS.filter(c => c.clientId === id);

  const cols = [
    { key:"firstName", label:"Client",    render: (_, r) => <div className="adm-client-cell"><div className="adm-avatar-sm">{r.firstName[0]}{r.lastName[0]}</div><div><div className="adm-bold">{r.firstName} {r.lastName}</div><div className="adm-sub-text adm-mono">{r.id}</div></div></div> },
    { key:"phone",     label:"Téléphone", render: v => <span className="adm-mono">{v}</span> },
    { key:"email",     label:"Email",     render: v => <span className="adm-sub-text">{v}</span> },
    { key:"city",      label:"Ville" },
    { key:"totalContracts", label:"Contrats", align:"center", render: v => <span className="adm-bold">{v}</span> },
    { key:"balance",   label:"Solde dû",  align:"right", render: v => v > 0 ? <span style={{color:"#ef4444",fontWeight:700}}>{v.toLocaleString("fr-DZ")} DA</span> : <span style={{color:"#22c55e"}}>✓ Soldé</span> },
    { key:"id",        label:"",          render: (_, r) => (
      <div className="adm-actions-cell">
        <Btn small variant="ghost" onClick={e => { e.stopPropagation(); setViewCl(r); }}>👁</Btn>
        <Btn small variant="ghost" onClick={e => { e.stopPropagation(); openEdit(r); }}>✎</Btn>
        <Btn small variant="danger" onClick={e => { e.stopPropagation(); setDelId(r.id); }}>✕</Btn>
      </div>
    )},
  ];

  return (
    <div className="adm-page">
      <PageHeader title="Clients" sub={`${clients.length} clients enregistrés`} action={<Btn onClick={openAdd}>+ Nouveau client</Btn>} />

      <div className="adm-stats-grid adm-stats-3">
        <StatCard label="Total clients"    value={clients.length} icon="👥" accent />
        <StatCard label="Solde impayé"     value={clients.filter(c => c.balance > 0).length} icon="⚠" />
        <StatCard label="Contrats actifs"  value={MOCK_CONTRACTS.filter(c => c.status === "active").length} icon="📋" />
      </div>

      <div className="adm-toolbar"><SearchBar value={search} onChange={e => setSearch(e.target.value)} placeholder="Nom, téléphone, email, ville…" /></div>

      <Card style={{ padding: 0 }}><Table columns={cols} data={filtered} onRowClick={r => setViewCl(r)} /></Card>

      <Modal open={!!viewCl} onClose={() => setViewCl(null)} title="Fiche client" width={480}>
        {viewCl && (() => {
          const cc = getContracts(viewCl.id);
          return (
            <div>
              <div className="adm-client-profile">
                <div className="adm-avatar-lg">{viewCl.firstName[0]}{viewCl.lastName[0]}</div>
                <div>
                  <div className="adm-profile-name">{viewCl.firstName} {viewCl.lastName}</div>
                  <div className="adm-sub-text">{viewCl.city} · {viewCl.id}</div>
                  {viewCl.balance > 0 && <Badge color="danger">Solde dû : {viewCl.balance.toLocaleString("fr-DZ")} DA</Badge>}
                </div>
              </div>
              {[["Téléphone", viewCl.phone], ["Email", viewCl.email], ["Ville", viewCl.city]].map(([l, v]) => (
                <div key={l} className="adm-detail-row"><span className="adm-detail-label">{l}</span><span className="adm-detail-value">{v}</span></div>
              ))}
              <div className="adm-contracts-history">
                <div className="adm-bold" style={{ marginBottom: 10 }}>Historique des contrats</div>
                {cc.length === 0 ? <p className="adm-sub-text">Aucun contrat</p> : cc.map(c => {
                  const s = CONTRACT_STATUS[c.status];
                  return (
                    <div key={c.id} className="adm-history-row">
                      <span className="adm-mono adm-sub-text">{c.id}</span>
                      <span>{new Date(c.startDate).toLocaleDateString("fr-DZ")}</span>
                      <span className="adm-price-cell">{c.totalAmount.toLocaleString("fr-DZ")} DA</span>
                      <Badge color={s.color}>{s.label}</Badge>
                    </div>
                  );
                })}
              </div>
              <div className="adm-modal-footer">
                <Btn variant="ghost" onClick={() => { setViewCl(null); openEdit(viewCl); }}>✎ Modifier</Btn>
                <Btn variant="ghost" onClick={() => setViewCl(null)}>Fermer</Btn>
              </div>
            </div>
          );
        })()}
      </Modal>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editId ? "Modifier le client" : "Nouveau client"} width={480}>
        <div className="adm-form-grid">
          {[["Prénom","firstName"],["Nom","lastName"],["Téléphone","phone"],["Email","email"],["Ville","city"]].map(([l, k]) => (
            <div key={k} className={k === "email" || k === "city" ? "adm-form-full" : ""}>
              <Lbl>{l}</Lbl>
              <Inp value={form[k] || ""} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} placeholder={l} />
            </div>
          ))}
        </div>
        <div className="adm-modal-footer">
          <Btn variant="ghost" onClick={() => setModalOpen(false)}>Annuler</Btn>
          <Btn onClick={save}>{editId ? "Enregistrer" : "Ajouter"}</Btn>
        </div>
      </Modal>

      <Modal open={!!delId} onClose={() => setDelId(null)} title="Supprimer le client" width={360}>
        <p className="adm-confirm-text">Cette action est irréversible.</p>
        <div className="adm-modal-footer">
          <Btn variant="ghost" onClick={() => setDelId(null)}>Annuler</Btn>
          <Btn variant="danger" onClick={() => del(delId)}>Supprimer</Btn>
        </div>
      </Modal>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAINTENANCE PAGE
// ─────────────────────────────────────────────────────────────────────────────
function MaintenancePage() {
  const [records, setRecords]     = useState(MOCK_MAINTENANCE);
  const [search, setSearch]       = useState("");
  const [filterStatus, setFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId]       = useState(null);
  const [delId, setDelId]         = useState(null);
  const [form, setForm] = useState({ vehicleId:"", type:"Révision", description:"", scheduledDate:"", status:"scheduled", cost:0 });

  const filtered = records.filter(r => {
    const v = MOCK_VEHICLES.find(ve => ve.id === r.vehicleId);
    const q = search.toLowerCase();
    return (
      (!q || [r.id, r.type, r.description, v?.brand, v?.model, v?.plate].filter(Boolean).some(f => f.toLowerCase().includes(q))) &&
      (filterStatus === "all" || r.status === filterStatus)
    );
  });

  const openAdd  = () => { setForm({ vehicleId:"", type:"Révision", description:"", scheduledDate:"", status:"scheduled", cost:0 }); setEditId(null); setModalOpen(true); };
  const openEdit = r => { setForm({ ...r }); setEditId(r.id); setModalOpen(true); };
  const save = () => {
    if (editId) setRecords(rs => rs.map(r => r.id === editId ? { ...r, ...form } : r));
    else { const id = `M${String(records.length + 1).padStart(3, "0")}`; setRecords(rs => [...rs, { ...form, id }]); }
    setModalOpen(false);
  };
  const del = id => { setRecords(rs => rs.filter(r => r.id !== id)); setDelId(null); };

  const statusColorMap = { info: "#3b82f6", warning: "#eab308", success: "#22c55e" };
  const stats = {
    scheduled: records.filter(r => r.status === "scheduled").length,
    ongoing:   records.filter(r => r.status === "ongoing").length,
    total:     records.reduce((s, r) => s + r.cost, 0),
  };

  const cols = [
    { key:"id",            label:"ID",          render: v => <span className="adm-mono">{v}</span> },
    { key:"vehicleId",     label:"Véhicule",    render: v => { const vh = MOCK_VEHICLES.find(x => x.id === v); return vh ? <div><div className="adm-bold">{vh.brand} {vh.model}</div><div className="adm-mono adm-sub-text">{vh.plate}</div></div> : v; } },
    { key:"type",          label:"Type",        render: v => <span className="adm-type-badge">{v}</span> },
    { key:"description",   label:"Description", render: v => <span className="adm-sub-text">{v}</span> },
    { key:"scheduledDate", label:"Date",        render: v => new Date(v).toLocaleDateString("fr-DZ") },
    { key:"cost",          label:"Coût",        align:"right", render: v => `${v.toLocaleString("fr-DZ")} DA` },
    { key:"status",        label:"Statut",      render: v => { const s = MAINTENANCE_STATUS[v]; return <Badge color={s.color}>{s.label}</Badge>; } },
    { key:"id",            label:"",            render: (_, r) => (
      <div className="adm-actions-cell">
        {r.status === "scheduled" && <Btn small variant="ghost" onClick={e => { e.stopPropagation(); setRecords(rs => rs.map(x => x.id === r.id ? { ...x, status:"ongoing" } : x)); }}>▶</Btn>}
        {r.status === "ongoing"   && <Btn small variant="ghost" onClick={e => { e.stopPropagation(); setRecords(rs => rs.map(x => x.id === r.id ? { ...x, status:"done"    } : x)); }}>✓</Btn>}
        <Btn small variant="ghost" onClick={e => { e.stopPropagation(); openEdit(r); }}>✎</Btn>
        <Btn small variant="danger" onClick={e => { e.stopPropagation(); setDelId(r.id); }}>✕</Btn>
      </div>
    )},
  ];

  return (
    <div className="adm-page">
      <PageHeader title="Maintenance" sub="Suivi des interventions sur la flotte" action={<Btn onClick={openAdd}>+ Planifier</Btn>} />

      <div className="adm-stats-grid adm-stats-3">
        <StatCard label="Planifiées" value={stats.scheduled} icon="📅" accent />
        <StatCard label="En cours"   value={stats.ongoing}   icon="⚙" />
        <StatCard label="Coût total" value={`${(stats.total / 1000).toFixed(0)}K DA`} icon="💸" />
      </div>

      <Card style={{ marginBottom: 20 }}>
        <div className="adm-section-title" style={{ marginBottom: 14 }}>Calendrier des interventions</div>
        <div className="adm-calendar-list">
          {records.filter(r => r.status !== "done").sort((a, b) => new Date(a.scheduledDate) - new Date(b.scheduledDate)).map(r => {
            const v = MOCK_VEHICLES.find(ve => ve.id === r.vehicleId);
            const s = MAINTENANCE_STATUS[r.status];
            return (
              <div key={r.id} className="adm-calendar-item">
                <div className="adm-calendar-bar" style={{ background: statusColorMap[s.color] }} />
                <div className="adm-calendar-info">
                  <div className="adm-bold">{v?.brand} {v?.model}</div>
                  <div className="adm-sub-text">{r.type} · {r.description}</div>
                </div>
                <div className="adm-calendar-right">
                  <div className="adm-bold">{new Date(r.scheduledDate).toLocaleDateString("fr-DZ")}</div>
                  <Badge color={s.color}>{s.label}</Badge>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <div className="adm-toolbar">
        <SearchBar value={search} onChange={e => setSearch(e.target.value)} placeholder="Véhicule, type…" />
        <Sel value={filterStatus} onChange={e => setFilter(e.target.value)}>
          <option value="all">Tous</option>
          {Object.entries(MAINTENANCE_STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </Sel>
      </div>
      <Card style={{ padding: 0 }}><Table columns={cols} data={filtered} /></Card>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editId ? "Modifier" : "Planifier une maintenance"} width={500}>
        <div className="adm-form-grid">
          <div className="adm-form-full"><Lbl>Véhicule</Lbl><Sel value={form.vehicleId} onChange={e => setForm(f => ({ ...f, vehicleId: e.target.value }))} style={{ width:"100%" }}><option value="">-- Sélectionner --</option>{MOCK_VEHICLES.map(v => <option key={v.id} value={v.id}>{v.brand} {v.model} ({v.plate})</option>)}</Sel></div>
          <div><Lbl>Type</Lbl><Sel value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} style={{ width:"100%" }}>{MAINTENANCE_TYPES.map(ty => <option key={ty}>{ty}</option>)}</Sel></div>
          <div><Lbl>Date prévue</Lbl><Inp type="date" value={form.scheduledDate} onChange={e => setForm(f => ({ ...f, scheduledDate: e.target.value }))} /></div>
          <div className="adm-form-full"><Lbl>Description</Lbl><Inp value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Détail de l'intervention…" /></div>
          <div><Lbl>Coût estimé (DA)</Lbl><Inp value={form.cost} onChange={e => setForm(f => ({ ...f, cost: Number(e.target.value) }))} placeholder="0" /></div>
          <div><Lbl>Statut</Lbl><Sel value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))} style={{ width:"100%" }}>{Object.entries(MAINTENANCE_STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</Sel></div>
        </div>
        <div className="adm-modal-footer">
          <Btn variant="ghost" onClick={() => setModalOpen(false)}>Annuler</Btn>
          <Btn onClick={save}>{editId ? "Enregistrer" : "Planifier"}</Btn>
        </div>
      </Modal>

      <Modal open={!!delId} onClose={() => setDelId(null)} title="Supprimer l'intervention" width={360}>
        <p className="adm-confirm-text">Cette action est irréversible.</p>
        <div className="adm-modal-footer">
          <Btn variant="ghost" onClick={() => setDelId(null)}>Annuler</Btn>
          <Btn variant="danger" onClick={() => del(delId)}>Supprimer</Btn>
        </div>
      </Modal>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// REPORTS PAGE
// ─────────────────────────────────────────────────────────────────────────────
function ReportsPage() {
  const totalRevenue = MOCK_CONTRACTS.filter(c => c.status !== "cancelled").reduce((s, c) => s + c.totalAmount, 0);
  const maintCost    = MOCK_MAINTENANCE.reduce((s, m) => s + m.cost, 0);
  const max          = Math.max(...CHART_DATA.map(d => d.revenue));

  const topClients = MOCK_CLIENTS
    .map(c => ({ ...c, spent: MOCK_CONTRACTS.filter(co => co.clientId === c.id && co.status !== "cancelled").reduce((s, co) => s + co.totalAmount, 0) }))
    .sort((a, b) => b.spent - a.spent)
    .slice(0, 5);

  const vUtil    = MOCK_VEHICLES.map(v => ({ ...v, cnt: MOCK_CONTRACTS.filter(c => c.vehicleId === v.id).length })).sort((a, b) => b.cnt - a.cnt);
  const maxCnt   = Math.max(...vUtil.map(v => v.cnt)) || 1;
  const cColorMap = { success:"#22c55e", accent:"#ff7e20", warning:"#eab308", muted:"#888", danger:"#ef4444", info:"#3b82f6" };

  return (
    <div className="adm-page">
      <PageHeader title="Rapports" sub="Synthèse et analyses de votre activité" />

      <div className="adm-stats-grid">
        <StatCard label="Revenus bruts"     value={`${(totalRevenue / 1000).toFixed(0)}K DA`}            icon="💰" accent />
        <StatCard label="Coûts maintenance" value={`${(maintCost / 1000).toFixed(0)}K DA`}               icon="🔧" />
        <StatCard label="Revenus nets"      value={`${((totalRevenue - maintCost) / 1000).toFixed(0)}K DA`} icon="📈" />
        <StatCard label="Taux d'occupation" value={`${Math.round((MOCK_VEHICLES.filter(v => v.status === "rented").length / MOCK_VEHICLES.length) * 100)}%`} icon="⬡" />
      </div>

      <div className="adm-dash-row">
        <Card className="adm-chart-card">
          <div className="adm-chart-header">
            <div>
              <div className="adm-chart-label">Revenus mensuels</div>
              <div className="adm-chart-value">{CHART_DATA.reduce((s, d) => s + d.revenue, 0).toLocaleString("fr-DZ")} DA</div>
            </div>
            <span className="adm-sub-text">6 derniers mois</span>
          </div>
          <div className="adm-bars">
            {CHART_DATA.map((d, i) => {
              const h = Math.round((d.revenue / max) * 100);
              const isLast = i === CHART_DATA.length - 1;
              return (
                <div key={i} className="adm-bar-col">
                  <span className="adm-bar-val">{Math.round(d.revenue / 1000)}K</span>
                  <div className="adm-bar" style={{ height: h, background: isLast ? "#ff7e20" : "rgba(255,126,32,0.25)", border: isLast ? "none" : "1px solid rgba(255,126,32,0.3)" }} />
                  <span className="adm-bar-label">{d.month}</span>
                </div>
              );
            })}
          </div>
        </Card>

        <Card>
          <div className="adm-section-label" style={{ marginBottom: 16 }}>Contrats par statut</div>
          {Object.entries(CONTRACT_STATUS).map(([k, v]) => {
            const count = MOCK_CONTRACTS.filter(c => c.status === k).length;
            const pct = Math.round((count / MOCK_CONTRACTS.length) * 100);
            const color = cColorMap[v.color];
            return (
              <div key={k} className="adm-fleet-row">
                <div className="adm-fleet-row-top">
                  <span>{v.label}</span>
                  <span style={{ color }}>{count} <span className="adm-muted">({pct}%)</span></span>
                </div>
                <div className="adm-progress-bg">
                  <div className="adm-progress-fill" style={{ width: `${pct}%`, background: color }} />
                </div>
              </div>
            );
          })}
        </Card>
      </div>

      <div className="adm-dash-row">
        <Card>
          <div className="adm-section-title" style={{ marginBottom: 16 }}>Top 5 clients</div>
          {topClients.map((c, i) => (
            <div key={c.id} className="adm-top-client-row">
              <span className="adm-rank">#{i + 1}</span>
              <div className={`adm-rank-avatar${i === 0 ? " adm-rank-first" : ""}`}>{c.firstName[0]}{c.lastName[0]}</div>
              <div className="adm-flex-1">
                <div className="adm-bold">{c.firstName} {c.lastName}</div>
                <div className="adm-sub-text">{c.totalContracts} contrat{c.totalContracts > 1 ? "s" : ""}</div>
              </div>
              <span className="adm-bold">{c.spent.toLocaleString("fr-DZ")} DA</span>
            </div>
          ))}
        </Card>

        <Card>
          <div className="adm-section-title" style={{ marginBottom: 16 }}>Utilisation des véhicules</div>
          {vUtil.map(v => {
            const pct = Math.round((v.cnt / maxCnt) * 100);
            const s = VEHICLE_STATUS[v.status];
            const color = cColorMap[s.color];
            return (
              <div key={v.id} className="adm-fleet-row">
                <div className="adm-fleet-row-top">
                  <div style={{ display:"flex", alignItems:"center", gap: 8 }}>
                    <span>{v.brand} {v.model}</span>
                    <Badge color={s.color}>{s.label}</Badge>
                  </div>
                  <span className="adm-sub-text">{v.cnt} loc.</span>
                </div>
                <div className="adm-progress-bg">
                  <div className="adm-progress-fill" style={{ width: `${pct}%`, background: color }} />
                </div>
              </div>
            );
          })}
        </Card>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// APP SHELL
// ─────────────────────────────────────────────────────────────────────────────
function AppShell() {
  const [page, setPage] = useState("dashboard");
  const pages = {
    dashboard:   <DashboardPage onNavigate={setPage} />,
    vehicles:    <VehiclesPage />,
    contracts:   <ContractsPage />,
    clients:     <ClientsPage />,
    maintenance: <MaintenancePage />,
    reports:     <ReportsPage />,
  };

  return (
    <div className="adm-shell">
      <Sidebar activePage={page} onNavigate={setPage} />
      <div className="adm-main">
        <Topbar activePage={page} />
        <main className="adm-content">{pages[page]}</main>
      </div>
    </div>
  );
}

export default function Admin() {
  return (
    <ThemeProvider>
      <AppShell />
    </ThemeProvider>
  );
}