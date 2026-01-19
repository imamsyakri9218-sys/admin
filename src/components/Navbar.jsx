import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { getRoleFromToken } from "../utils/auth";

export default function Navbar() {
  const navigate = useNavigate();
  const role = getRoleFromToken(); // "ADMIN" | "USER" | null

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6">
      {/* LEFT */}
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold text-gray-800">
          Admin Dashboard
        </h1>

        {/* ROLE BADGE */}
        {role && (
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              role === "ADMIN"
                ? "bg-red-100 text-red-700"
                : "bg-blue-100 text-blue-700"
            }`}
          >
            {role}
          </span>
        )}
      </div>

      {/* RIGHT */}
      <button
        onClick={logout}
        className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
                   bg-gray-100 hover:bg-gray-200 text-gray-700 transition"
      >
        <LogOut size={16} />
        Logout
      </button>
    </header>
  );
}
