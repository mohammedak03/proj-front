import { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { Switch } from "../components/ui/switch";
import { Button } from "../components/ui/button";
import { Trash2, Star, MessageSquare } from "lucide-react";
import { getServiceReviews, mockServices } from "../data/mockData";
import { useLanguage } from "../context/LanguageContext";
import { cn } from "../components/ui/utils";
import { toast } from "sonner";

export function MyServices() {
  const { t, isRTL } = useLanguage();
  const [services, setServices] = useState(mockServices.slice(0, 3));

  const handleToggleAvailability = (serviceId: string) => {
    setServices((prev) =>
      prev.map((service) =>
        service.id === serviceId
          ? { ...service, available: !service.available }
          : service
      )
    );
    toast.success(t("dashboard.availabilityUpdated"));
  };

  const handleDeleteService = (serviceId: string) => {
    setServices((prev) => prev.filter((service) => service.id !== serviceId));
    toast.success(t("dashboard.serviceDeleted"));
  };

  return (
    <>
      <div className="space-y-4">
        {services.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-gray-500">
                {t("dashboard.noServices")}
              </p>
              <p className="text-sm text-gray-400 mt-2">
                {t("dashboard.noServicesDesc")}
              </p>
            </CardContent>
          </Card>
        ) : (
          services.map((service) => {
            const reviews = getServiceReviews(service.id);
            return (
              <Card key={service.id}>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Service Image */}
                    <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={service.imageUrl}
                        alt={service.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Service Info */}
                    <div className="flex-1">
                      <div
                        className={cn(
                          "flex flex-col justify-between gap-4 md:items-start",
                          isRTL ? "md:flex-row-reverse" : "md:flex-row"
                        )}
                      >
                        <div className={cn("min-w-0", isRTL ? "text-right" : "text-left")}>
                          <h3 className="text-xl font-semibold mb-1">
                            {service.name}
                          </h3>
                          <p className="text-gray-600 mb-2">
                            {service.serviceType} • {service.location}
                          </p>
                          <div className="flex items-center gap-2 mb-3">
                            <Star className="size-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-medium">{service.rating}</span>
                            <span className="text-sm text-gray-500">
                              ({service.reviewCount} {t("home.reviews")})
                            </span>
                          </div>
                        </div>

                        {/* Controls */}
                        <div
                          className={cn(
                            "flex shrink-0 flex-col gap-3 md:min-w-[170px]",
                            isRTL ? "md:items-start" : "md:items-end"
                          )}
                        >
                          <div
                            className={cn(
                              "flex items-center gap-3 whitespace-nowrap",
                              isRTL
                                ? "flex-row-reverse md:justify-start"
                                : "md:justify-end"
                            )}
                          >
                            <span className="text-sm">
                              {service.available ? t("dashboard.available") : t("dashboard.unavailable")}
                            </span>
                            <Switch
                              checked={service.available}
                              onCheckedChange={() =>
                                handleToggleAvailability(service.id)
                              }
                            />
                          </div>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDeleteService(service.id)}
                            className={cn(
                              "flex items-center gap-2 whitespace-nowrap",
                              isRTL
                                ? "md:self-start flex-row-reverse"
                                : "md:self-end"
                            )}
                          >
                            <Trash2 className="size-4" />
                            {t("common.delete")}
                          </Button>
                        </div>
                      </div>

                      {/* Reviews Section */}
                      <div className="mt-4 pt-4 border-t">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold flex items-center gap-2">
                            <MessageSquare className="size-4" />
                            {t("dashboard.recentReviews")}
                          </h4>
                        </div>

                        {reviews.length === 0 ? (
                          <p className="text-sm text-gray-500">
                            {t("dashboard.noReviews")}
                          </p>
                        ) : (
                          <div className="space-y-2">
                            {reviews.slice(0, 2).map((review) => (
                              <div
                                key={review.id}
                                className="bg-gray-50 rounded-lg p-3"
                              >
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="text-sm font-medium">
                                    {review.customerName}
                                  </span>
                                  <div className="flex gap-0.5">
                                    {[...Array(5)].map((_, i) => (
                                      <Star
                                        key={i}
                                        className={`size-3 ${
                                          i < review.rating
                                            ? "fill-yellow-400 text-yellow-400"
                                            : "text-gray-300"
                                        }`}
                                      />
                                    ))}
                                  </div>
                                </div>
                                <p className="text-sm text-gray-600">
                                  {review.comment}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </>
  );
}
