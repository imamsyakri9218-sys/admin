import { NavLink } from "react-router-dom";
import { LayoutDashboard, Users, CalendarCheck } from "lucide-react";

export default function Sidebar() {
  const menu = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Users", path: "/users", icon: Users },
    { name: "Bookings", path: "/bookings", icon: CalendarCheck },
  ];

  return (
    <aside className="w-64 min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <div className="p-6 text-2xl font-extrabold border-b border-slate-700">
        ADMIN PANEL
      </div>

      <nav className="p-4 space-y-2">
        {menu.map((m) => {
          const Icon = m.icon;
          return (
            <NavLink
              key={m.path}
              to={m.path}
              end
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                  isActive
                    ? "bg-blue-600 text-white shadow"
                    : "text-slate-300 hover:bg-slate-700 hover:text-white"
                }`
              }
            >
              <Icon size={20} />
              {m.name}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
