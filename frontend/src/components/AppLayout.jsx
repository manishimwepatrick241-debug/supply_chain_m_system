import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const links = [{"to":"/","label":"Supplier"},{"to":"/shipments","label":"Shipment"},{"to":"/deliveries","label":"Delivery"},{"to":"/reports","label":"Reports"}];

export default function AppLayout() {
  const { logout } = useAuth();

  return (
    <div className="min-h-screen bg-surface text-ink">
      <header className="bg-sidebar text-sidebar-text border-b-4 border-accent">
        <div className="px-5 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-accent"></p>
            <h1 className="text-xl font-bold mt-1">SupplyNet SCMS</h1>
          </div>

          <nav className="flex items-center gap-2 flex-wrap justify-end">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-2 text-sm font-medium transition ${
                    isActive ? "bg-accent text-accent-text shadow" : "hover:bg-white/10"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-3">
            <button
              type="button"
              onClick={logout}
              className="rounded-lg border border-red-400 px-4 py-2 text-sm font-semibold text-red-200 hover:bg-red-500/20"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="p-6 md:p-10">
        <Outlet />
      </main>
    </div>
  );
}

