import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import {
  BarChart3,
  Bell,
  BookUser,
  Brain,
  LayoutDashboard,
  Lightbulb,
  LogOut,
  Menu,
  MessageSquare,
  Settings,
  ShieldAlert,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";

interface NavLink {
  icon: React.ReactNode;
  label: string;
  id: string;
}

interface SidebarProps {
  onNavigate: (page: string) => void;
  activeSection?: string;
  setActiveSection?: (section: string) => void;
}

function getNavLinks(role: string): NavLink[] {
  if (role === "User") {
    return [
      {
        icon: <LayoutDashboard size={18} />,
        label: "Overview",
        id: "overview",
      },
      { icon: <TrendingUp size={18} />, label: "Trends", id: "trends" },
      { icon: <Lightbulb size={18} />, label: "Insights", id: "insights" },
      { icon: <Settings size={18} />, label: "Settings", id: "settings" },
    ];
  }
  if (role === "Peer Support") {
    return [
      { icon: <Users size={18} />, label: "My Users", id: "users" },
      { icon: <Bell size={18} />, label: "Alerts", id: "alerts" },
      { icon: <BookUser size={18} />, label: "Contacts", id: "contacts" },
      { icon: <MessageSquare size={18} />, label: "Messages", id: "messages" },
    ];
  }
  return [
    { icon: <LayoutDashboard size={18} />, label: "Overview", id: "overview" },
    { icon: <Users size={18} />, label: "Users", id: "users" },
    { icon: <ShieldAlert size={18} />, label: "Alerts", id: "alerts" },
    { icon: <BarChart3 size={18} />, label: "Analytics", id: "analytics" },
  ];
}

export function Sidebar({
  onNavigate,
  activeSection = "overview",
  setActiveSection,
}: SidebarProps) {
  const { currentUser, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navLinks = getNavLinks(currentUser?.role ?? "");

  function handleLogout() {
    logout();
    onNavigate("landing");
  }

  const initials = currentUser?.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2.5 px-6 py-5 border-b border-sidebar-border">
        <div className="w-8 h-8 rounded-lg bg-health-blue flex items-center justify-center">
          <Brain size={16} className="text-white" />
        </div>
        <span className="font-display font-bold text-white text-lg tracking-tight">
          Digital Phenotyping
        </span>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navLinks.map((link, i) => (
          <button
            key={link.id}
            type="button"
            data-ocid={`sidebar.nav_link.${i + 1}`}
            onClick={() => {
              setActiveSection?.(link.id);
              setMobileOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeSection === link.id
                ? "bg-sidebar-accent text-white"
                : "text-sidebar-foreground/70 hover:text-white hover:bg-sidebar-accent/50"
            }`}
          >
            {link.icon}
            {link.label}
          </button>
        ))}
      </nav>

      <div className="px-3 py-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 px-3 py-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-health-blue flex items-center justify-center text-white text-xs font-bold">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-medium truncate">
              {currentUser?.name}
            </p>
            <p className="text-sidebar-foreground/50 text-xs truncate">
              {currentUser?.role}
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          data-ocid="sidebar.logout_button"
          onClick={handleLogout}
          className="w-full justify-start gap-2 text-sidebar-foreground/70 hover:text-white hover:bg-sidebar-accent/50 text-sm"
        >
          <LogOut size={16} />
          Log Out
        </Button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden md:flex w-64 flex-shrink-0 bg-sidebar h-screen sticky top-0 flex-col">
        {sidebarContent}
      </aside>

      <div className="md:hidden fixed top-4 left-4 z-50">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="bg-sidebar text-white hover:bg-sidebar-accent"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </Button>
      </div>

      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          <div className="w-64 bg-sidebar flex flex-col">{sidebarContent}</div>
          <button
            type="button"
            aria-label="Close menu"
            className="flex-1 bg-black/50 border-0"
            onClick={() => setMobileOpen(false)}
            onKeyUp={(e) => e.key === "Escape" && setMobileOpen(false)}
          />
        </div>
      )}
    </>
  );
}
