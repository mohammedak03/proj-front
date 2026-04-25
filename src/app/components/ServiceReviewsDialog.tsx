import { CalendarDays, Star } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { ScrollArea } from "../components/ui/scroll-area";
import { getServiceReviews, type Service } from "../data/mockData";
import { useLanguage } from "../context/LanguageContext";

interface ServiceReviewsDialogProps {
  service: Service | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ServiceReviewsDialog({
  service,
  open,
  onOpenChange,
}: ServiceReviewsDialogProps) {
  const { t, language } = useLanguage();

  if (!service) {
    return null;
  }

  const reviews = getServiceReviews(service.id);
  const dateFormatter = new Intl.DateTimeFormat(
    language === "ar" ? "ar-SA" : "en-US",
    { dateStyle: "medium" }
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{t("complaints.reviewsTab")}</DialogTitle>
          <DialogDescription>
            {service.name} {t("home.by")} {service.craftsmanName}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-3 md:grid-cols-[220px_1fr]">
          <div className="rounded-xl bg-[#0f4c75] p-5 text-white">
            <div className="flex items-center gap-2">
              <Star className="size-6 fill-yellow-400 text-yellow-400" />
              <span className="text-3xl font-bold">{service.rating}</span>
            </div>
            <p className="mt-2 text-sm text-blue-100">
              {service.reviewCount} {t("home.reviews")}
            </p>
          </div>

          <div className="rounded-xl border bg-slate-50 p-5">
            <p className="mt-1 text-lg font-semibold text-gray-900">
              {service.name}
            </p>
            <p className="mt-2 text-sm text-gray-600">
              {t("customer.craftsman")}: {service.craftsmanName}
            </p>
          </div>
        </div>

        <ScrollArea className="h-[420px] pr-4">
          {reviews.length === 0 ? (
            <div className="rounded-xl border border-dashed p-8 text-center text-sm text-gray-500">
              {t("dashboard.noReviews")}
            </div>
          ) : (
            <div className="space-y-3">
              {reviews.map((review) => (
                <div key={review.id} className="rounded-xl border bg-white p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-gray-900">
                          {review.customerName}
                        </span>
                        <div className="flex items-center gap-0.5">
                          {[...Array(5)].map((_, index) => (
                            <Star
                              key={index}
                              className={`size-4 ${
                                index < review.rating
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-gray-600">
                        {review.comment}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <CalendarDays className="size-4" />
                      <span>{dateFormatter.format(review.createdAt)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
