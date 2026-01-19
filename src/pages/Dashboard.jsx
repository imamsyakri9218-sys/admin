import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { Users, Calendar, Clock } from "lucide-react";
import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  { name: "Mon", booking: 4 },
  { name: "Tue", booking: 6 },
  { name: "Wed", booking: 5 },
  { name: "Thu", booking: 8 },
  { name: "Fri", booking: 10 },
];

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="p-8">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-extrabold mb-8"
          >
            Overview
          </motion.h2>

          {/* STAT CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              { title: "Total Users", icon: Users, color: "blue" },
              { title: "Total Bookings", icon: Calendar, color: "green" },
              { title: "Pending", icon: Clock, color: "yellow" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`bg-white rounded-2xl shadow-lg p-6 border-l-4 border-${item.color}-500`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">{item.title}</p>
                      <h3 className="text-4xl font-bold mt-2">—</h3>
                    </div>
                    <Icon size={36} className={`text-${item.color}-500`} />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* CHART */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <h3 className="font-bold mb-4">Bookings This Week</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={data}>
                <XAxis dataKey="name" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="booking"
                  stroke="#2563eb"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
