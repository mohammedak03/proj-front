import { Link } from "react-router";
import { Search, Wrench, User } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { LanguageToggle } from "../components/LanguageToggle";
import { useLanguage } from "../context/LanguageContext";

interface NavbarProps {
  onSearch?: (query: string) => void;
  searchValue?: string;
}

export function Navbar({ onSearch, searchValue }: NavbarProps) {
  const { t } = useLanguage();

  return (
    <nav className="bg-[#0f4c75] text-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/home" className="flex items-center gap-2">
            <Wrench className="size-8" />
            <div>
              <h1 className="text-xl font-semibold">{t("landing.platform")}</h1>
            </div>
          </Link>

          {/* Search Bar */}
          {onSearch && (
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400 rtl:left-auto rtl:right-3" />
              <Input
                type="text"
                placeholder={t("nav.searchPlaceholder")}
                value={searchValue}
                onChange={(e) => onSearch(e.target.value)}
                className="pl-10 rtl:pr-10 rtl:pl-3 bg-white text-gray-900"
              />
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-3">
            <LanguageToggle />
            <Link to="/customer-profile">
              <Button variant="ghost" className="text-white hover:bg-[#0d3d5c] flex items-center gap-2">
                <User className="size-4" />
                <span className="hidden md:inline">{t("customer.myProfile")}</span>
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="secondary" className="whitespace-nowrap">
                {t("nav.loginRegister")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}