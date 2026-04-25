import { Languages } from "lucide-react";
import { Button } from "../components/ui/button";
import { useLanguage } from "../context/LanguageContext";
import { cn } from "../components/ui/utils";

interface LanguageToggleProps {
  className?: string;
}

export function LanguageToggle({ className }: LanguageToggleProps) {
  const { language, toggleLanguage } = useLanguage();

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleLanguage}
      className={cn(
        "min-w-[112px] bg-white/10 text-white border-white/30 hover:bg-white/20 hover:border-white/50",
        className
      )}
    >
      <Languages className="size-4" />
      <span className="text-sm leading-none">
        {language === "en" ? "العربية" : "English"}
      </span>
    </Button>
  );
}
