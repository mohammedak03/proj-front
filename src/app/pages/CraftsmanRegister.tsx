import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Wrench } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { LanguageToggle } from "../components/LanguageToggle";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { toast } from "sonner";

export function CraftsmanRegister() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    fullName: "",
    emailOrPhone: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName || !formData.emailOrPhone || !formData.password) {
      toast.error(t("serviceRequest.error"));
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error(t("auth.passwordMismatch"));
      return;
    }

    const success = await register(
      formData.fullName,
      formData.emailOrPhone,
      formData.password,
      formData.emailOrPhone
    );

    if (success) {
      toast.success(t("auth.registerSuccess"));
      navigate("/dashboard");
    } else {
      toast.error(t("auth.registerFailed"));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f4c75] to-[#1b6ca8] flex items-center justify-center p-4">
      {/* Language Toggle */}
      <div className="absolute top-6 right-6 z-10 rtl:right-auto rtl:left-6">
        <LanguageToggle />
      </div>

      <Card className="w-full max-w-xl">
        <CardHeader className="text-center py-8">
          <div className="flex justify-center mb-6">
            <div className="bg-[#0f4c75] p-4 rounded-full">
              <Wrench className="size-10 text-white" />
            </div>
          </div>
          <CardTitle className="text-3xl">{t("auth.craftsmanRegister")}</CardTitle>
        </CardHeader>

        <CardContent className="px-8 pb-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="fullName">{t("auth.fullName")}</Label>
              <Input
                id="fullName"
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
                placeholder={t("serviceRequest.fullNamePlaceholder")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="emailOrPhone">{t("auth.emailOrPhone")}</Label>
              <Input
                id="emailOrPhone"
                value={formData.emailOrPhone}
                onChange={(e) =>
                  setFormData({ ...formData, emailOrPhone: e.target.value })
                }
                placeholder={t("auth.emailOrPhonePlaceholder")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">{t("auth.password")}</Label>
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                placeholder={t("auth.passwordPlaceholder")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">{t("auth.confirmPassword")}</Label>
              <Input
                id="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({ ...formData, confirmPassword: e.target.value })
                }
                placeholder={t("auth.confirmPasswordPlaceholder")}
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-[#0f4c75] hover:bg-[#0d3d5c] h-12 text-lg"
            >
              {t("auth.registerButton")}
            </Button>

            <div className="text-center">
              {t("auth.alreadyAccount")}{" "}
              <Link to="/login" className="text-[#0f4c75] hover:underline font-medium">
                {t("auth.loginHere")}
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}