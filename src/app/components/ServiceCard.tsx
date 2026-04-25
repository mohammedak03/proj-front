import { Star, MapPin } from "lucide-react";
import { Card, CardContent, CardFooter } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { useLanguage } from "../context/LanguageContext";
import type { Service } from "../data/mockData";

interface ServiceCardProps {
  service: Service;
  onRequestService: (service: Service) => void;
  onViewReviews: (service: Service) => void;
}

export function ServiceCard({
  service,
  onRequestService,
  onViewReviews,
}: ServiceCardProps) {
  const { t } = useLanguage();

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      {/* Service Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={service.imageUrl}
          alt={service.name}
          className="w-full h-full object-cover"
        />
        {!service.available && (
          <div className="absolute top-2 right-2 rtl:right-auto rtl:left-2">
            <Badge variant="secondary" className="bg-gray-500 text-white">
              {t("home.unavailable")}
            </Badge>
          </div>
        )}
      </div>

      <CardContent className="p-4">
        {/* Service Name */}
        <h3 className="text-lg font-semibold mb-1">{service.name}</h3>

        {/* Craftsman Name */}
        <p className="text-sm text-gray-600 mb-2">{t("home.by")} {service.craftsmanName}</p>

        {/* Location */}
        <div className="flex items-center gap-1 text-sm text-gray-500 mb-3">
          <MapPin className="size-4" />
          <span>{service.location}</span>
        </div>

        {/* Rating */}
        <button
          type="button"
          onClick={() => onViewReviews(service)}
          className="group flex cursor-pointer items-center gap-2 rounded-md text-left transition-colors hover:text-[#0f4c75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f4c75] focus-visible:ring-offset-2"
        >
          <div className="flex items-center gap-1">
            <Star className="size-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{service.rating}</span>
          </div>
          <span className="text-sm text-gray-500 transition-colors group-hover:text-[#0f4c75]">
            ({service.reviewCount} {t("home.reviews")})
          </span>
        </button>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button
          onClick={() => onRequestService(service)}
          disabled={!service.available}
          className="w-full bg-[#0f4c75] hover:bg-[#0d3d5c]"
        >
          {t("home.serviceRequest")}
        </Button>
      </CardFooter>
    </Card>
  );
}
