import { useState } from "react";
import { HelpCircle, X, Mail, Phone, MessageCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { useLanguage } from "../context/LanguageContext";
import { toast } from "sonner";

export function HelpSupport() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast.error(t("help.error"));
      return;
    }

    toast.success(t("help.success"));
    setFormData({ name: "", email: "", message: "" });
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Help Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 rtl:right-auto rtl:left-6 z-50 bg-[#0f4c75] text-white rounded-full p-4 shadow-lg hover:bg-[#0d3d5c] transition-all hover:scale-110 group"
        aria-label="Help & Support"
      >
        <HelpCircle className="size-6" />
        <span className="absolute bottom-full right-0 rtl:right-auto rtl:left-0 mb-2 px-3 py-1 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          {t("help.needHelp")}
        </span>
      </button>

      {/* Help Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center gap-2">
              <HelpCircle className="size-6 text-[#0f4c75]" />
              {t("help.title")}
            </DialogTitle>
            <DialogDescription>{t("help.description")}</DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Quick Contact Options */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <a
                href="tel:+966501234567"
                className="flex flex-col items-center gap-2 p-4 border rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Phone className="size-6 text-[#0f4c75]" />
                <span className="text-sm font-medium">{t("help.phone")}</span>
                <span className="text-xs text-gray-500">+966 50 123 4567</span>
              </a>

              <a
                href="mailto:support@craftsmanship.com"
                className="flex flex-col items-center gap-2 p-4 border rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Mail className="size-6 text-[#0f4c75]" />
                <span className="text-sm font-medium">{t("help.email")}</span>
                <span className="text-xs text-gray-500">support@crafts...</span>
              </a>

              <button
                onClick={() => window.open("https://wa.me/966501234567", "_blank")}
                className="flex flex-col items-center gap-2 p-4 border rounded-lg hover:bg-gray-50 transition-colors"
              >
                <MessageCircle className="size-6 text-[#0f4c75]" />
                <span className="text-sm font-medium">{t("help.whatsapp")}</span>
                <span className="text-xs text-gray-500">{t("help.chat")}</span>
              </button>
            </div>

            {/* Contact Form */}
            <div className="border-t pt-6">
              <h3 className="font-semibold mb-4">{t("help.sendMessage")}</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="help-name">{t("help.yourName")}</Label>
                  <Input
                    id="help-name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder={t("help.namePlaceholder")}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="help-email">{t("help.yourEmail")}</Label>
                  <Input
                    id="help-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder={t("help.emailPlaceholder")}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="help-message">{t("help.message")}</Label>
                  <Textarea
                    id="help-message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder={t("help.messagePlaceholder")}
                    rows={4}
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsOpen(false)}
                    className="flex-1"
                  >
                    {t("common.cancel")}
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-[#0f4c75] hover:bg-[#0d3d5c]"
                  >
                    {t("common.submit")}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
