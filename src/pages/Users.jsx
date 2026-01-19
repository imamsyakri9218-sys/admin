import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import api from "../api/axios";
import { motion } from "framer-motion";
import {
  User,
  Search,
  ChevronLeft,
  ChevronRight,
  Shield,
  ShieldOff,
} from "lucide-react";

const ITEMS_PER_PAGE = 5;

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    api.get("/users")
      .then((res) => setUsers(res.data))
      .catch(() => {
        // fallback dummy
        setUsers([
          { id: 1, name: "Admin Utama", email: "admin@mail.com", role: "ADMIN" },
          { id: 2, name: "User A", email: "a@mail.com", role: "USER" },
          { id: 3, name: "User B", email: "b@mail.com", role: "USER" },
          { id: 4, name: "User C", email: "c@mail.com", role: "USER" },
          { id: 5, name: "User D", email: "d@mail.com", role: "USER" },
          { id: 6, name: "User E", email: "e@mail.com", role: "USER" },
        ]);
      })
      .finally(() => setLoading(false));
  }, []);

  // 🔍 SEARCH
  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.email.toLowerCase().includes(query.toLowerCase())
  );

  // 📄 PAGINATION
  const totalPages = Math.ceil(filteredUsers.length / ITEMS_PER_PAGE);
  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const currentUsers = filteredUsers.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  useEffect(() => {
    setPage(1);
  }, [query]);

  // 🔐 ROLE ACTION
  const changeRole = (id, currentRole) => {
    const nextRole = currentRole === "ADMIN" ? "USER" : "ADMIN";

    const ok = confirm(
      `Yakin ubah role jadi ${nextRole}?`
    );
    if (!ok) return;

    // 🔌 BACKEND READY
    // api.patch(`/users/${id}/role`, { role: nextRole });

    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, role: nextRole } : u
      )
    );
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="p-8">
          {/* HEADER */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-between items-center mb-6"
          >
            <h2 className="text-3xl font-extrabold">Users</h2>

            {/* SEARCH */}
            <div className="relative w-72">
              <Search
                className="absolute left-3 top-2.5 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search name or email..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </motion.div>

          {/* TABLE */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="p-4 text-left">Name</th>
                  <th className="p-4 text-left">Email</th>
                  <th className="p-4 text-left">Role</th>
                  <th className="p-4 text-left">Action</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="4" className="p-6 text-center text-gray-400">
                      Loading users...
                    </td>
                  </tr>
                ) : currentUsers.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="p-10 text-center text-gray-400">
                      <div className="flex flex-col items-center gap-2">
                        <User size={32} />
                        <span>No users found</span>
                      </div>
                    </td>
                  </tr>
                ) : (
                  currentUsers.map((u) => (
                    <motion.tr
                      key={u.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="border-t hover:bg-gray-50"
                    >
                      <td className="p-4">{u.name}</td>
                      <td className="p-4">{u.email}</td>
                      <td className="p-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            u.role === "ADMIN"
                              ? "bg-red-100 text-red-600"
                              : "bg-blue-100 text-blue-600"
                          }`}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td className="p-4">
                        <button
                          onClick={() => changeRole(u.id, u.role)}
                          className={`flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold transition ${
                            u.role === "ADMIN"
                              ? "bg-gray-200 hover:bg-gray-300 text-gray-700"
                              : "bg-green-500 hover:bg-green-600 text-white"
                          }`}
                        >
                          {u.role === "ADMIN" ? (
                            <>
                              <ShieldOff size={14} /> Demote
                            </>
                          ) : (
                            <>
                              <Shield size={14} /> Promote
                            </>
                          )}
                        </button>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINATION */}
          {!loading && totalPages > 1 && (
            <div className="flex justify-between items-center mt-6">
              <span className="text-sm text-gray-500">
                Page {page} of {totalPages}
              </span>

              <div className="flex gap-2">
                <button
                  disabled={page === 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="flex items-center gap-1 px-3 py-2 rounded-lg border disabled:opacity-40"
                >
                  <ChevronLeft size={16} />
                  Prev
                </button>

                <button
                  disabled={page === totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="flex items-center gap-1 px-3 py-2 rounded-lg border disabled:opacity-40"
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
