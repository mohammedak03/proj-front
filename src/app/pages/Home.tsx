import { useState, useMemo } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Navbar } from "../components/Navbar";
import { ServiceCard } from "../components/ServiceCard";
import { ServiceReviewsDialog } from "../components/ServiceReviewsDialog";
import { ServiceRequestDialog } from "../components/ServiceRequestDialog";
import { mockServices, type Service } from "../data/mockData";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Filter } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function Home() {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState<string>("all");
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedReviewsService, setSelectedReviewsService] =
    useState<Service | null>(null);
  const [requestDialogOpen, setRequestDialogOpen] = useState(false);
  const [reviewsDialogOpen, setReviewsDialogOpen] = useState(false);

  // Get unique cities
  const cities = useMemo(() => {
    const uniqueCities = Array.from(
      new Set(mockServices.map((s) => s.location))
    );
    return ["all", ...uniqueCities];
  }, []);

  // Filter services
  const filteredServices = useMemo(() => {
    return mockServices.filter((service) => {
      const matchesSearch =
        service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.craftsmanName.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCity =
        selectedCity === "all" || service.location === selectedCity;

      return matchesSearch && matchesCity;
    });
  }, [searchQuery, selectedCity]);

  const handleRequestService = (service: Service) => {
    setSelectedService(service);
    setRequestDialogOpen(true);
  };

  const handleViewReviews = (service: Service) => {
    setSelectedReviewsService(service);
    setReviewsDialogOpen(true);
  };

  const handleReviewsDialogChange = (open: boolean) => {
    setReviewsDialogOpen(open);
    if (!open) {
      setSelectedReviewsService(null);
    }
  };

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    fade: true,
    arrows: true,
  };

  const heroImages = [
    {
      url: "https://images.unsplash.com/photo-1632918572888-7a975f4b67b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmFmdHNtZW4lMjB3b3JrZXJzJTIwaW5kdXN0cmlhbCUyMGNvbnN0cnVjdGlvbiUyMGNhcnBlbnRyeSUyMHBsdW1iaW5nJTIwZWxlY3RyaWNhbHxlbnwxfHx8fDE3NzcxMjMwOTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: t("home.title"),
      subtitle: t("home.subtitle"),
    },
    {
      url: "https://images.unsplash.com/photo-1546964432-2ca7fcd08632?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxjcmFmdHNtZW4lMjB3b3JrZXJzJTIwaW5kdXN0cmlhbCUyMGNvbnN0cnVjdGlvbiUyMGNhcnBlbnRyeSUyMHBsdW1iaW5nJTIwZWxlY3RyaWNhbHxlbnwxfHx8fDE3NzcxMjMwOTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: t("home.title"),
      subtitle: t("home.subtitle"),
    },
    {
      url: "https://images.unsplash.com/photo-1533369257659-6132475f793c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxjcmFmdHNtZW4lMjB3b3JrZXJzJTIwaW5kdXN0cmlhbCUyMGNvbnN0cnVjdGlvbiUyMGNhcnBlbnRyeSUyMHBsdW1iaW5nJTIwZWxlY3RyaWNhbHxlbnwxfHx8fDE3NzcxMjMwOTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: t("home.title"),
      subtitle: t("home.subtitle"),
    },
    {
      url: "https://images.unsplash.com/photo-1769353086138-19ee65291a04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxjcmFmdHNtZW4lMjB3b3JrZXJzJTIwaW5kdXN0cmlhbCUyMGNvbnN0cnVjdGlvbiUyMGNhcnBlbnRyeSUyMHBsdW1iaW5nJTIwZWxlY3RyaWNhbHxlbnwxfHx8fDE3NzcxMjMwOTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: t("home.title"),
      subtitle: t("home.subtitle"),
    },
    {
      url: "https://images.unsplash.com/photo-1763942445857-9d954a879d94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxjcmFmdHNtZW4lMjB3b3JrZXJzJTIwaW5kdXN0cmlhbCUyMGNvbnN0cnVjdGlvbiUyMGNhcnBlbnRyeSUyMHBsdW1iaW5nJTIwZWxlY3RyaWNhbHxlbnwxfHx8fDE3NzcxMjMwOTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: t("home.title"),
      subtitle: t("home.subtitle"),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onSearch={setSearchQuery} searchValue={searchQuery} />

      {/* Hero Carousel Section */}
      <section className="relative h-[350px] md:h-[420px]">
        <Slider {...sliderSettings}>
          {heroImages.map((image, index) => (
            <div key={index} className="relative h-[350px] md:h-[420px]">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${image.url})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#0f4c75]/90 to-[#1b6ca8]/70"></div>
              </div>
              <div className="relative h-full flex items-center justify-center">
                <div className="container mx-auto px-4 text-center text-white">
                  <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
                    {image.title}
                  </h1>
                  <p className="text-xl md:text-2xl text-blue-100 drop-shadow-md">
                    {image.subtitle}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </section>

      {/* Filter Bar */}
      <section className="bg-white border-b py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="size-5 text-gray-600" />
              <span className="font-medium">{t("home.filterBy")}</span>
            </div>
            <Select value={selectedCity} onValueChange={setSelectedCity}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder={t("home.filterBy")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("home.allCities")}</SelectItem>
                {cities.slice(1).map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">{t("home.availableServices")}</h2>

        {filteredServices.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              {t("home.noServices")}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onRequestService={handleRequestService}
                onViewReviews={handleViewReviews}
              />
            ))}
          </div>
        )}
      </section>

      {/* Service Request Dialog */}
      <ServiceRequestDialog
        service={selectedService}
        open={requestDialogOpen}
        onOpenChange={setRequestDialogOpen}
      />

      <ServiceReviewsDialog
        service={selectedReviewsService}
        open={reviewsDialogOpen}
        onOpenChange={handleReviewsDialogChange}
      />
    </div>
  );
}
