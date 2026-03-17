import { Button } from "@/components/ui/button";
import {
  Activity,
  Bell,
  Brain,
  CheckCircle,
  ChevronRight,
  Moon,
  Shield,
  Users,
  Zap,
} from "lucide-react";

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  function scrollToSection(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-background font-body">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-health-blue flex items-center justify-center">
              <Brain size={16} className="text-white" />
            </div>
            <span className="font-display font-bold text-xl text-foreground tracking-tight">
              Digital Phenotyping
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              data-ocid="nav.login_button"
              onClick={() => onNavigate("login")}
            >
              Login
            </Button>
            <Button
              data-ocid="nav.signup_button"
              onClick={() => onNavigate("signup")}
              className="bg-health-blue hover:bg-blue-600 text-white"
            >
              Sign Up
            </Button>
          </div>
        </div>
      </nav>

      <section className="relative pt-32 pb-24 px-6 overflow-hidden">
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(59,130,246,0.15) 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 80% 80%, rgba(16,185,129,0.1) 0%, transparent 60%)",
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] -z-10 opacity-5">
          <svg
            viewBox="0 0 800 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <title>Pulse wave decoration</title>
            <polyline
              points="0,100 80,100 100,40 120,160 140,60 160,140 180,80 200,120 220,100 800,100"
              stroke="#3B82F6"
              strokeWidth="3"
              fill="none"
            />
          </svg>
        </div>

        <div className="max-w-4xl mx-auto text-center fade-in">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 border border-blue-200 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-health-success animate-pulse" />
            AI-Powered Recovery Monitoring
          </div>
          <h1 className="font-display text-6xl md:text-7xl font-bold text-foreground leading-tight mb-6">
            Digital Phenotyping
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
            Early Relapse Prevention System —{" "}
            <span className="text-foreground font-medium">
              Protecting Recovery
            </span>{" "}
            Through Passive Monitoring and AI-Powered Behavioral Analysis
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Button
              data-ocid="landing.get_started_button"
              onClick={() => onNavigate("signup")}
              className="bg-health-blue hover:bg-blue-600 text-white h-12 px-8 text-base rounded-xl gap-2"
            >
              Get Started <ChevronRight size={18} />
            </Button>
            <Button
              variant="outline"
              data-ocid="landing.learn_more_button"
              onClick={() => scrollToSection("how-it-works")}
              className="h-12 px-8 text-base rounded-xl"
            >
              Learn More
            </Button>
          </div>
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
            {[
              { value: "94%", label: "Detection Accuracy" },
              { value: "48h", label: "Early Warning" },
              { value: "3.2x", label: "Better Outcomes" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl font-bold text-health-blue">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Three seamless layers of protection working together in real-time
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                icon: <Activity size={28} className="text-health-blue" />,
                title: "Passive Monitoring",
                desc: "Device sensors silently track sleep patterns, movement, and social activity — completely in the background, no manual input needed.",
              },
              {
                step: "02",
                icon: <Brain size={28} className="text-health-success" />,
                title: "AI Risk Detection",
                desc: "Our algorithm analyzes behavioral patterns in real-time, flagging changes that historically precede relapse — before you're aware of the risk.",
              },
              {
                step: "03",
                icon: <Users size={28} className="text-health-warning" />,
                title: "Peer Intervention",
                desc: "Trusted contacts are instantly alerted to provide timely human support, connecting community at the moment it matters most.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative bg-background rounded-2xl p-8 card-hover shadow-card"
              >
                <div className="text-5xl font-display font-bold text-border mb-4">
                  {item.step}
                </div>
                <div className="w-12 h-12 rounded-xl bg-white shadow-xs flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">
              Everything You Need
            </h2>
            <p className="text-muted-foreground text-lg">
              Comprehensive monitoring, intelligently packaged
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Moon size={22} className="text-health-blue" />,
                title: "Sleep Tracking",
                desc: "Monitors sleep duration and quality patterns as key recovery indicators.",
              },
              {
                icon: <Activity size={22} className="text-health-success" />,
                title: "Mobility Analysis",
                desc: "GPS and accelerometer data reveal physical activity levels and isolation.",
              },
              {
                icon: <Users size={22} className="text-health-warning" />,
                title: "Social Activity",
                desc: "Communication patterns surface social withdrawal before it becomes critical.",
              },
              {
                icon: <Zap size={22} className="text-purple-500" />,
                title: "AI Insights",
                desc: "Real-time analysis generates actionable, personalized behavioral insights.",
              },
              {
                icon: <Bell size={22} className="text-health-danger" />,
                title: "Peer Alerts",
                desc: "Instant smart notifications reach your support network when you need them.",
              },
              {
                icon: <Shield size={22} className="text-teal-500" />,
                title: "Privacy First",
                desc: "End-to-end encryption, user-controlled sharing, zero data brokering.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="bg-white rounded-2xl p-6 shadow-card card-hover border border-border"
              >
                <div className="w-10 h-10 rounded-xl bg-background flex items-center justify-center mb-4">
                  {f.icon}
                </div>
                <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                  {f.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-sidebar">
        <div className="max-w-4xl mx-auto text-center">
          <Shield size={40} className="text-health-blue mx-auto mb-6" />
          <h2 className="font-display text-4xl font-bold text-white mb-6">
            Your Data, Your Control
          </h2>
          <p className="text-sidebar-foreground/70 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
            Digital Phenotyping was built with privacy as a core principle — not
            an afterthought. Every data point you share is protected by
            end-to-end encryption and you control exactly who sees what.
          </p>
          <div className="grid sm:grid-cols-3 gap-6 text-left">
            {[
              {
                icon: <CheckCircle size={20} className="text-health-success" />,
                title: "Explicit Consent",
                desc: "Every data collection requires your active opt-in",
              },
              {
                icon: <CheckCircle size={20} className="text-health-success" />,
                title: "E2E Encryption",
                desc: "Data is encrypted in transit and at rest",
              },
              {
                icon: <CheckCircle size={20} className="text-health-success" />,
                title: "Granular Sharing",
                desc: "Choose exactly what your contacts can see",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-sidebar-accent rounded-xl p-5"
              >
                <div className="flex items-center gap-2 mb-2">
                  {item.icon}
                  <h4 className="text-white font-semibold">{item.title}</h4>
                </div>
                <p className="text-sidebar-foreground/60 text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-border bg-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-health-blue flex items-center justify-center">
              <Brain size={12} className="text-white" />
            </div>
            <span className="font-display font-bold text-foreground">
              Digital Phenotyping
            </span>
          </div>
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-health-blue hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
