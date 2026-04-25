import { useState } from "react";
import { useNavigate } from "react-router";
import {
  LayoutDashboard,
  Briefcase,
  PlusCircle,
  MessageSquare,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { LanguageToggle } from "../components/LanguageToggle";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { MyServices } from "../components/MyServices";
import { cn } from "../components/ui/utils";

export function CraftsmanDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<"services" | "requests">(
    "services"
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!user) {
    navigate("/login");
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navigationItems = [
    {
      id: "services",
      label: t("dashboard.myServices"),
      icon: Briefcase,
      onClick: () => setActiveTab("services"),
    },
    {
      id: "requests",
      label: t("dashboard.requests"),
      icon: LayoutDashboard,
      onClick: () => navigate("/requests"),
    },
    {
      id: "complaints",
      label: t("complaints.title"),
      icon: MessageSquare,
      onClick: () => navigate("/complaints-reviews"),
    },
    {
      id: "add-service",
      label: t("dashboard.addService"),
      icon: PlusCircle,
      onClick: () => navigate("/add-service"),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="lg:hidden bg-[#0f4c75] text-white p-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">{t("dashboard.title")}</h1>
        <div className="flex items-center gap-2">
          <LanguageToggle />
          <button onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={cn(
            "fixed lg:static inset-0 z-50 w-64 bg-[#0f4c75] text-white transition-transform lg:translate-x-0",
            sidebarOpen ? "translate-x-0" : "-translate-x-full rtl:translate-x-full rtl:lg:translate-x-0"
          )}
        >
          <div className="p-6">
            <div className="mb-6 flex items-start justify-between gap-3 lg:flex-col lg:items-stretch lg:justify-start">
              <div className="min-w-0">
                <h2 className="text-2xl font-bold leading-tight">
                  {t("landing.platform")}
                </h2>
              </div>
              <div className="hidden lg:block">
                <LanguageToggle className="w-full justify-center" />
              </div>
            </div>

            {/* User Info */}
            <div className="bg-[#0d3d5c] rounded-lg p-4 mb-6">
              <p className="text-sm text-blue-200">{t("dashboard.welcome")}</p>
              <p className="font-semibold">{user.name}</p>
              <p className="text-sm text-blue-200 mt-1">{user.email}</p>
            </div>

            {/* Navigation */}
            <nav className="space-y-2">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    item.onClick();
                    setSidebarOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                    item.id === activeTab
                      ? "bg-[#1b6ca8]"
                      : "hover:bg-[#0d3d5c]"
                  )}
                >
                  <item.icon className="size-5" />
                  <span>{item.label}</span>
                </button>
              ))}

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-600 transition-colors mt-4"
              >
                <LogOut className="size-5" />
                <span>{t("common.logout")}</span>
              </button>
            </nav>
          </div>
        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">{t("dashboard.myServices")}</h1>
            <MyServices />
          </div>
        </main>
      </div>
    </div>
  );
}
