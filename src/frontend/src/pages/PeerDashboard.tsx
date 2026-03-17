import { Sidebar } from "@/components/layout/Sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MOCK_ALERTS, MOCK_USERS, type RiskLevel } from "@/lib/aiSimulation";
import {
  AlertTriangle,
  Bell,
  CheckCircle,
  Clock,
  Shield,
  UserPlus,
  X,
} from "lucide-react";
import { useState } from "react";

interface PeerDashboardProps {
  onNavigate: (page: string) => void;
}

function RiskBadge({ risk }: { risk: RiskLevel }) {
  const cls = {
    High: "bg-red-100 text-red-700 border-red-300",
    Medium: "bg-amber-100 text-amber-700 border-amber-300",
    Low: "bg-emerald-100 text-emerald-700 border-emerald-300",
  }[risk];
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-xs font-semibold ${cls}`}
    >
      {risk}
    </span>
  );
}

const CONTACTS = [
  { id: 1, name: "Dr. Kavita Mehta", role: "Counselor" },
  { id: 2, name: "Vikram Singh", role: "Family Member" },
  { id: 3, name: "Ananya Rao", role: "Sponsor" },
];

export function PeerDashboard({ onNavigate }: PeerDashboardProps) {
  const [activeSection, setActiveSection] = useState("users");
  const [alerts, setAlerts] = useState(MOCK_ALERTS);
  const [contacts, setContacts] = useState(CONTACTS);
  const [showAddContact, setShowAddContact] = useState(false);
  const [newContact, setNewContact] = useState({ name: "", role: "" });

  function markResponded(id: number) {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, responded: true } : a)),
    );
  }

  function addContact() {
    if (newContact.name.trim()) {
      setContacts((prev) => [...prev, { id: Date.now(), ...newContact }]);
      setNewContact({ name: "", role: "" });
      setShowAddContact(false);
    }
  }

  const activeAlerts = alerts.filter((a) => !a.responded).length;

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
            Peer Support Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Monitor and support your assigned recovery contacts
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-5 mb-8">
          {[
            {
              label: "Assigned Users",
              value: MOCK_USERS.length,
              icon: <Shield size={20} className="text-health-blue" />,
              bg: "bg-blue-50",
            },
            {
              label: "Active Alerts",
              value: activeAlerts,
              icon: <Bell size={20} className="text-health-danger" />,
              bg: "bg-red-50",
            },
            {
              label: "Responded Today",
              value: alerts.filter((a) => a.responded).length,
              icon: <CheckCircle size={20} className="text-health-success" />,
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

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Assigned Users */}
          <div className="bg-white rounded-2xl shadow-card overflow-hidden">
            <div className="p-5 border-b border-border">
              <h3 className="font-display font-semibold text-lg text-foreground">
                Assigned Users
              </h3>
            </div>
            <div className="divide-y divide-border">
              {MOCK_USERS.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center gap-4 p-4 hover:bg-background transition-colors"
                >
                  <div className="w-9 h-9 rounded-full bg-health-blue flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                    {user.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground text-sm">
                      {user.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Last active {user.lastActive}
                    </p>
                  </div>
                  <RiskBadge risk={user.risk} />
                </div>
              ))}
            </div>
          </div>

          {/* Alert Feed */}
          <div className="bg-white rounded-2xl shadow-card overflow-hidden">
            <div className="p-5 border-b border-border">
              <h3 className="font-display font-semibold text-lg text-foreground">
                Alert Feed
              </h3>
            </div>
            <div
              data-ocid="peer_dashboard.alert_feed"
              className="divide-y divide-border"
            >
              {alerts.map((alert, i) => (
                <div
                  key={alert.id}
                  className={`p-4 ${alert.responded ? "opacity-60" : ""}`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${alert.risk === "High" ? "bg-health-danger" : "bg-health-warning"}`}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-sm text-foreground">
                          {alert.userName}
                        </span>
                        <RiskBadge risk={alert.risk} />
                        {alert.responded && (
                          <span className="text-xs text-health-success font-medium">
                            ✓ Responded
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {alert.message}
                      </p>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock size={11} /> {alert.time}
                        </span>
                        {!alert.responded && (
                          <Button
                            size="sm"
                            variant="outline"
                            data-ocid={`peer_dashboard.respond_button.${i + 1}`}
                            onClick={() => markResponded(alert.id)}
                            className="h-6 text-xs px-2 text-health-success border-health-success hover:bg-emerald-50"
                          >
                            Mark as Responded
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contacts */}
        <div className="mt-6 bg-white rounded-2xl shadow-card">
          <div className="p-5 border-b border-border flex items-center justify-between">
            <h3 className="font-display font-semibold text-lg text-foreground">
              Contacts
            </h3>
            <Button
              size="sm"
              onClick={() => setShowAddContact(!showAddContact)}
              className="bg-health-blue hover:bg-blue-600 text-white gap-1.5"
            >
              {showAddContact ? <X size={14} /> : <UserPlus size={14} />}
              {showAddContact ? "Cancel" : "Add Contact"}
            </Button>
          </div>

          {showAddContact && (
            <div className="p-4 bg-background border-b border-border flex gap-3 flex-wrap">
              <Input
                placeholder="Contact name"
                value={newContact.name}
                onChange={(e) =>
                  setNewContact((p) => ({ ...p, name: e.target.value }))
                }
                className="flex-1 min-w-40"
              />
              <Input
                placeholder="Role (e.g. Sponsor)"
                value={newContact.role}
                onChange={(e) =>
                  setNewContact((p) => ({ ...p, role: e.target.value }))
                }
                className="flex-1 min-w-40"
              />
              <Button
                onClick={addContact}
                className="bg-health-blue hover:bg-blue-600 text-white"
              >
                Add
              </Button>
            </div>
          )}

          <div className="divide-y divide-border">
            {contacts.map((c) => (
              <div key={c.id} className="flex items-center gap-4 px-5 py-3">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground text-sm font-bold">
                  {c.name[0]}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {c.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{c.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
