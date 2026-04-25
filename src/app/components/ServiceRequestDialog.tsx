import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import { toast } from "sonner";
import { useLanguage } from "../context/LanguageContext";
import type { Service } from "../data/mockData";

interface ServiceRequestDialogProps {
  service: Service | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ServiceRequestDialog({
  service,
  open,
  onOpenChange,
}: ServiceRequestDialogProps) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    address: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName || !formData.phoneNumber || !formData.address) {
      toast.error(t("serviceRequest.error"));
      return;
    }

    // Mock submission
    toast.success(t("serviceRequest.success"));
    setFormData({ fullName: "", phoneNumber: "", address: "" });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{t("serviceRequest.title")}</DialogTitle>
          <DialogDescription>
            {service && (
              <>
                {t("serviceRequest.service")} <span className="font-medium">{service.name}</span> {t("home.by")}{" "}
                {service.craftsmanName}
              </>
            )}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="fullName">{t("serviceRequest.fullName")}</Label>
              <Input
                id="fullName"
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
                placeholder={t("serviceRequest.fullNamePlaceholder")}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="phoneNumber">{t("serviceRequest.phoneNumber")}</Label>
              <Input
                id="phoneNumber"
                value={formData.phoneNumber}
                onChange={(e) =>
                  setFormData({ ...formData, phoneNumber: e.target.value })
                }
                placeholder={t("serviceRequest.phoneNumberPlaceholder")}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="address">{t("serviceRequest.address")}</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                placeholder={t("serviceRequest.addressPlaceholder")}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              {t("common.cancel")}
            </Button>
            <Button type="submit" className="bg-[#0f4c75] hover:bg-[#0d3d5c]">
              {t("common.submit")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}