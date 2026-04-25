import { Link } from "react-router";
import { Home } from "lucide-react";
import { Button } from "../components/ui/button";
import { LanguageToggle } from "../components/LanguageToggle";
import { useLanguage } from "../context/LanguageContext";

export function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f4c75] to-[#1b6ca8] flex items-center justify-center p-4">
      {/* Language Toggle */}
      <div className="absolute top-6 right-6 z-10 rtl:right-auto rtl:left-6">
        <LanguageToggle />
      </div>

      <div className="text-center text-white">
        <h1 className="text-9xl font-bold mb-4">404</h1>
        <h2 className="text-3xl font-semibold mb-4">{t("notFound.title")}</h2>
        <p className="text-blue-200 mb-8 text-lg">
          {t("notFound.description")}
        </p>
        <Link to="/">
          <Button variant="secondary" size="lg" className="flex items-center gap-2">
            <Home className="size-5" />
            {t("notFound.goHome")}
          </Button>
        </Link>
      </div>
    </div>
  );
}