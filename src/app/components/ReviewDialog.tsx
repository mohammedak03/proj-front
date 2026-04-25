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
import { Textarea } from "../components/ui/textarea";
import { Button } from "../components/ui/button";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "../context/LanguageContext";

interface ReviewDialogProps {
  serviceName?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ReviewDialog({
  serviceName,
  open,
  onOpenChange,
}: ReviewDialogProps) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    customerName: "",
    rating: 0,
    comment: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.customerName || formData.rating === 0 || !formData.comment) {
      toast.error(t("review.error"));
      return;
    }

    // Mock submission
    toast.success(t("review.success"));
    setFormData({ customerName: "", rating: 0, comment: "" });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{t("review.title")}</DialogTitle>
          <DialogDescription>
            {serviceName && `${t("review.shareExperience")} ${serviceName}`}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="customerName">{t("review.customerName")}</Label>
              <Input
                id="customerName"
                value={formData.customerName}
                onChange={(e) =>
                  setFormData({ ...formData, customerName: e.target.value })
                }
                placeholder={t("review.customerNamePlaceholder")}
              />
            </div>

            <div className="grid gap-2">
              <Label>{t("review.rating")}</Label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setFormData({ ...formData, rating: star })}
                    className="focus:outline-none"
                  >
                    <Star
                      className={`size-8 ${
                        star <= formData.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="comment">{t("review.feedback")}</Label>
              <Textarea
                id="comment"
                value={formData.comment}
                onChange={(e) =>
                  setFormData({ ...formData, comment: e.target.value })
                }
                placeholder={t("review.feedbackPlaceholder")}
                rows={4}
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