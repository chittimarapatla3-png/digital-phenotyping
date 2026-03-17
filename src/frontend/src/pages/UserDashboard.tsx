import { Sidebar } from "@/components/layout/Sidebar";
import { useAuth } from "@/context/AuthContext";
import {
  type BehaviorMetrics,
  type RiskLevel,
  computeRisk,
  generate7DayHistory,
  generateMetrics,
  getAIInsight,
  getSuggestedActions,
  varyMetrics,
} from "@/lib/aiSimulation";
import {
  Activity,
  AlertTriangle,
  Brain,
  CheckCircle2,
  Moon,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface UserDashboardProps {
  onNavigate: (page: string) => void;
}

function RiskBadge({ risk }: { risk: RiskLevel }) {
  const cfg = {
    High: {
      cls: "bg-red-100 text-red-700 border-red-300",
      pulse: true,
      icon: <AlertTriangle size={14} />,
    },
    Medium: {
      cls: "bg-amber-100 text-amber-700 border-amber-300",
      pulse: false,
      icon: <AlertTriangle size={14} />,
    },
    Low: {
      cls: "bg-emerald-100 text-emerald-700 border-emerald-300",
      pulse: false,
      icon: <ShieldCheck size={14} />,
    },
  }[risk];

  return (
    <span
      data-ocid="user_dashboard.risk_badge"
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm font-semibold ${cfg.cls} ${cfg.pulse ? "pulse-ring-high" : ""}`}
    >
      {cfg.icon}
      {risk} Risk
    </span>
  );
}

export function UserDashboard({ onNavigate }: UserDashboardProps) {
  const { currentUser } = useAuth();
  const [activeSection, setActiveSection] = useState("overview");
  const [metrics, setMetrics] = useState<BehaviorMetrics>(() =>
    generateMetrics(),
  );
  const [history] = useState(() => generate7DayHistory());

  const risk = computeRisk(metrics);
  const insight = getAIInsight(risk, metrics);
  const actions = getSuggestedActions(risk);

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => varyMetrics(prev));
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  const chartData = history.map((h, i) => ({
    day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i],
    Sleep: h.sleep,
    Mobility: h.mobility,
    Social: h.socialActivity,
  }));

  const prevSleep = history[history.length - 2]?.sleep ?? metrics.sleep;
  const prevMobility =
    history[history.length - 2]?.mobility ?? metrics.mobility;
  const prevSocial =
    history[history.length - 2]?.socialActivity ?? metrics.socialActivity;

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar
        onNavigate={onNavigate}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      <main className="flex-1 min-w-0 p-6 md:p-8 fade-in">
        <div className="mb-8">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground">
                {greeting}, {currentUser?.name?.split(" ")[0]} 👋
              </h1>
              <p className="text-muted-foreground mt-1">
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
            <RiskBadge risk={risk} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          {[
            {
              icon: <Moon size={20} className="text-health-blue" />,
              label: "Sleep Score",
              value: `${metrics.sleep} hrs`,
              prev: prevSleep,
              curr: metrics.sleep,
              bg: "bg-blue-50",
            },
            {
              icon: <Activity size={20} className="text-health-success" />,
              label: "Mobility Index",
              value: `${metrics.mobility}%`,
              prev: prevMobility,
              curr: metrics.mobility,
              bg: "bg-emerald-50",
            },
            {
              icon: <Users size={20} className="text-health-warning" />,
              label: "Social Activity",
              value: `${metrics.socialActivity}%`,
              prev: prevSocial,
              curr: metrics.socialActivity,
              bg: "bg-amber-50",
            },
          ].map((card) => {
            const up = card.curr >= card.prev;
            return (
              <div
                key={card.label}
                className="bg-white rounded-2xl p-6 shadow-card card-hover"
              >
                <div
                  className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center mb-4`}
                >
                  {card.icon}
                </div>
                <p className="text-sm text-muted-foreground mb-1">
                  {card.label}
                </p>
                <p className="font-display text-2xl font-bold text-foreground">
                  {card.value}
                </p>
                <div
                  className={`flex items-center gap-1 mt-2 text-xs font-medium ${up ? "text-health-success" : "text-health-danger"}`}
                >
                  {up ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
                  {up ? "Up" : "Down"} from yesterday
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-card">
            <h3 className="font-display font-semibold text-lg text-foreground mb-5">
              7-Day Behavioral Trends
            </h3>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="Sleep"
                  stroke="#3B82F6"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="Mobility"
                  stroke="#10B981"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="Social"
                  stroke="#F59E0B"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-card">
            <h3 className="font-display font-semibold text-lg text-foreground mb-5">
              Weekly Activity Comparison
            </h3>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="Sleep" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Mobility" fill="#10B981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Social" fill="#F59E0B" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-card">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
              <Brain size={20} className="text-health-blue" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg text-foreground">
                AI Insights
              </h3>
              <p className="text-xs text-muted-foreground">
                Generated based on your current behavioral patterns
              </p>
            </div>
            <RiskBadge risk={risk} />
          </div>
          <p className="text-muted-foreground leading-relaxed mb-6">
            {insight}
          </p>
          <div>
            <h4 className="font-semibold text-foreground text-sm mb-3">
              Suggested Actions
            </h4>
            <div className="grid sm:grid-cols-2 gap-2">
              {actions.map((action) => (
                <div
                  key={action}
                  className="flex items-start gap-2 p-3 rounded-xl bg-background"
                >
                  <CheckCircle2
                    size={16}
                    className="text-health-success mt-0.5 flex-shrink-0"
                  />
                  <span className="text-sm text-muted-foreground">
                    {action}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
