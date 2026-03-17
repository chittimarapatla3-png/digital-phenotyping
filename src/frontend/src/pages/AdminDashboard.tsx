import { Sidebar } from "@/components/layout/Sidebar";
import { Button } from "@/components/ui/button";
import { MOCK_ALERTS, MOCK_USERS, type RiskLevel } from "@/lib/aiSimulation";
import { Activity, Bell, Users, Zap } from "lucide-react";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface AdminDashboardProps {
  onNavigate: (page: string) => void;
}

function RiskBadge({ risk }: { risk: RiskLevel }) {
  const cls = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-amber-100 text-amber-700",
    Low: "bg-emerald-100 text-emerald-700",
  }[risk];
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${cls}`}
    >
      {risk}
    </span>
  );
}

const RISK_SCORE: Record<RiskLevel, number> = { High: 85, Medium: 50, Low: 20 };
const RISK_COLOR: Record<RiskLevel, string> = {
  High: "#EF4444",
  Medium: "#F59E0B",
  Low: "#10B981",
};

export function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const [activeSection, setActiveSection] = useState("overview");

  const avgRisk = Math.round(
    MOCK_USERS.reduce((sum, u) => sum + RISK_SCORE[u.risk], 0) /
      MOCK_USERS.length,
  );
  const activeAlerts = MOCK_ALERTS.filter((a) => !a.responded).length;

  const pieData = [
    {
      name: "High",
      value: MOCK_USERS.filter((u) => u.risk === "High").length,
      color: "#EF4444",
    },
    {
      name: "Medium",
      value: MOCK_USERS.filter((u) => u.risk === "Medium").length,
      color: "#F59E0B",
    },
    {
      name: "Low",
      value: MOCK_USERS.filter((u) => u.risk === "Low").length,
      color: "#10B981",
    },
  ];

  const barData = MOCK_USERS.map((u) => ({
    name: u.name.split(" ")[0],
    risk: u.risk,
    Risk: RISK_SCORE[u.risk],
  }));

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar
        onNavigate={onNavigate}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      <main className="flex-1 min-w-0 p-6 md:p-8 fade-in">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-foreground">
            Admin Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            System-wide monitoring and analytics overview
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {[
            {
              label: "Total Users",
              value: MOCK_USERS.length,
              icon: <Users size={20} className="text-health-blue" />,
              bg: "bg-blue-50",
            },
            {
              label: "Active Alerts",
              value: activeAlerts,
              icon: <Bell size={20} className="text-health-danger" />,
              bg: "bg-red-50",
            },
            {
              label: "Avg Risk Score",
              value: `${avgRisk}%`,
              icon: <Activity size={20} className="text-health-warning" />,
              bg: "bg-amber-50",
            },
            {
              label: "Interventions",
              value: 3,
              icon: <Zap size={20} className="text-health-success" />,
              bg: "bg-emerald-50",
            },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-2xl p-5 shadow-card">
              <div
                className={`w-9 h-9 rounded-lg ${s.bg} flex items-center justify-center mb-3`}
              >
                {s.icon}
              </div>
              <p className="font-display text-2xl font-bold text-foreground">
                {s.value}
              </p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-card mb-6 overflow-hidden">
          <div className="p-5 border-b border-border">
            <h3 className="font-display font-semibold text-lg text-foreground">
              Users Overview
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table data-ocid="admin_dashboard.users_table" className="w-full">
              <thead className="bg-background">
                <tr>
                  {["Name", "Role", "Risk Level", "Last Active", "Actions"].map(
                    (col) => (
                      <th
                        key={col}
                        className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide px-5 py-3"
                      >
                        {col}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {MOCK_USERS.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-background transition-colors"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-health-blue flex items-center justify-center text-white text-xs font-bold">
                          {user.name[0]}
                        </div>
                        <span className="text-sm font-medium text-foreground">
                          {user.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-muted-foreground">
                      {user.role}
                    </td>
                    <td className="px-5 py-4">
                      <RiskBadge risk={user.risk} />
                    </td>
                    <td className="px-5 py-4 text-sm text-muted-foreground">
                      {user.lastActive}
                    </td>
                    <td className="px-5 py-4">
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-xs h-7"
                      >
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div
            data-ocid="admin_dashboard.alerts_panel"
            className="bg-white rounded-2xl shadow-card overflow-hidden"
          >
            <div className="p-5 border-b border-border">
              <h3 className="font-display font-semibold text-lg text-foreground">
                Alerts Monitor
              </h3>
            </div>
            <div className="divide-y divide-border">
              {MOCK_ALERTS.map((alert) => (
                <div key={alert.id} className="p-4">
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${alert.risk === "High" ? "bg-health-danger" : "bg-health-warning"}`}
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-sm">
                          {alert.userName}
                        </span>
                        <RiskBadge risk={alert.risk} />
                        {alert.responded && (
                          <span className="text-xs text-health-success">
                            ✓ Responded
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {alert.message}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {alert.time}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-card">
              <h3 className="font-display font-semibold text-base text-foreground mb-4">
                Risk Distribution
              </h3>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    outerRadius={70}
                    dataKey="value"
                    label={(e) => `${e.name}: ${e.value}`}
                  >
                    {pieData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-card">
              <h3 className="font-display font-semibold text-base text-foreground mb-4">
                Per-User Risk Score
              </h3>
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="Risk" radius={[4, 4, 0, 0]}>
                    {barData.map((entry) => (
                      <Cell key={entry.name} fill={RISK_COLOR[entry.risk]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
