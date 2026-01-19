import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import api from "../api/axios";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, Filter } from "lucide-react";
import { getRoleFromToken } from "../utils/auth";

const STATUS = ["ALL", "PENDING", "APPROVED", "REJECTED"];

export default function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("ALL");

  // modal state
  const [selected, setSelected] = useState(null);
  const [action, setAction] = useState(null);

  // 🔐 ROLE CHECK
  const role = getRoleFromToken(); // "ADMIN" | "USER"
  const isAdmin = role === "ADMIN";

  useEffect(() => {
    api
      .get("/bookings")
      .then((res) => setBookings(res.data))
      .catch(() => {
        // fallback dummy (AMAN UNTUK DEMO)
        setBookings([
          { id: 1, user: "User A", date: "2026-01-20", status: "PENDING" },
          { id: 2, user: "User B", date: "2026-01-21", status: "APPROVED" },
          { id: 3, user: "User C", date: "2026-01-22", status: "REJECTED" },
        ]);
      })
      .finally(() => setLoading(false));
  }, []);

  // 🔍 FILTER LOGIC
  const filteredBookings =
    filter === "ALL"
      ? bookings
      : bookings.filter((b) => b.status === filter);

  // ✅ CONFIRM ACTION
  const confirmAction = () => {
    if (!selected || !action) return;

    // 🔌 BACKEND READY
    // api.patch(`/bookings/${selected.id}`, { status: action });

    setBookings((prev) =>
      prev.map((b) =>
        b.id === selected.id ? { ...b, status: action } : b
      )
    );

    setSelected(null);
    setAction(null);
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
            <h2 className="text-3xl font-extrabold">Bookings</h2>

            {/* FILTER */}
            <div className="flex items-center gap-2">
              <Filter size={18} className="text-gray-500" />
              {STATUS.map((s) => (
                <button
                  key={s}
                  onClick={() => setFilter(s)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                    filter === s
                      ? "bg-blue-600 text-white"
                      : "bg-white border hover:bg-gray-50"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </motion.div>

          {/* TABLE */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="p-4 text-left">User</th>
                  <th className="p-4 text-left">Date</th>
                  <th className="p-4 text-left">Status</th>
                  {isAdmin && (
                    <th className="p-4 text-left">Action</th>
                  )}
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={isAdmin ? 4 : 3} className="p-6 text-center text-gray-400">
                      Loading bookings...
                    </td>
                  </tr>
                ) : filteredBookings.length === 0 ? (
                  <tr>
                    <td colSpan={isAdmin ? 4 : 3} className="p-10 text-center text-gray-400">
                      No bookings found
                    </td>
                  </tr>
                ) : (
                  filteredBookings.map((b) => (
                    <motion.tr
                      key={b.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="border-t hover:bg-gray-50"
                    >
                      <td className="p-4">{b.user}</td>
                      <td className="p-4">{b.date}</td>
                      <td className="p-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            b.status === "APPROVED"
                              ? "bg-green-100 text-green-600"
                              : b.status === "REJECTED"
                              ? "bg-red-100 text-red-600"
                              : "bg-yellow-100 text-yellow-600"
                          }`}
                        >
                          {b.status}
                        </span>
                      </td>

                      {/* 🔐 ACTION ADMIN ONLY */}
                      {isAdmin && (
                        <td className="p-4 flex gap-2">
                          {b.status === "PENDING" && (
                            <>
                              <button
                                onClick={() => {
                                  setSelected(b);
                                  setAction("APPROVED");
                                }}
                                className="p-2 rounded-lg bg-green-500 hover:bg-green-600 text-white"
                              >
                                <Check size={16} />
                              </button>
                              <button
                                onClick={() => {
                                  setSelected(b);
                                  setAction("REJECTED");
                                }}
                                className="p-2 rounded-lg bg-red-500 hover:bg-red-600 text-white"
                              >
                                <X size={16} />
                              </button>
                            </>
                          )}
                        </td>
                      )}
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>

      {/* CONFIRM MODAL */}
      <AnimatePresence>
        {selected && isAdmin && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-white rounded-2xl p-6 w-96 shadow-xl"
            >
              <h3 className="text-xl font-bold mb-4">
                Confirm Action
              </h3>
              <p className="text-gray-600 mb-6">
                Yakin ingin{" "}
                <span className="font-semibold">{action}</span>{" "}
                booking dari <b>{selected.user}</b>?
              </p>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => {
                    setSelected(null);
                    setAction(null);
                  }}
                  className="px-4 py-2 rounded-lg border"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmAction}
                  className={`px-4 py-2 rounded-lg text-white ${
                    action === "APPROVED"
                      ? "bg-green-600 hover:bg-green-700"
                      : "bg-red-600 hover:bg-red-700"
                  }`}
                >
                  Confirm
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
