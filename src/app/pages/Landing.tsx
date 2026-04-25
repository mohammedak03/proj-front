import { useNavigate } from "react-router";
import { Wrench, Search, ArrowRight } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { LanguageToggle } from "../components/LanguageToggle";
import { useLanguage } from "../context/LanguageContext";

export function Landing() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1773517459502-54c3a9b103a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b29scyUyMHdvcmtzaG9wJTIwYmx1ZXByaW50JTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NzUwNTQwNTN8MA&ixlib=rb-4.1.0&q=80&w=1080')`
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f4c75] via-[#1b6ca8] to-[#2d8ab8]" />

      {/* Language Toggle - Top Right */}
      <div className="absolute top-6 right-6 z-10">
        <LanguageToggle />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="bg-white/20 backdrop-blur-sm p-6 rounded-2xl">
              <Wrench className="size-16 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            {t("landing.welcome")}
          </h1>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {t("landing.platform")}
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            {t("landing.subtitle")}
          </p>
        </div>

        {/* Role Selection Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl w-full">
          {/* Craftsman Card */}
          <Card className="group hover:scale-105 transition-all duration-300 hover:shadow-2xl bg-white/95 backdrop-blur-sm border-2 border-transparent hover:border-[#0f4c75]">
            <CardContent className="p-8 text-center">
              <div className="flex justify-center mb-6">
                <div className="bg-gradient-to-br from-[#0f4c75] to-[#1b6ca8] p-6 rounded-full group-hover:scale-110 transition-transform">
                  <Wrench className="size-12 text-white" />
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {t("landing.craftsman.title")}
              </h3>
              
              <p className="text-gray-600 mb-6 min-h-[3rem]">
                {t("landing.craftsman.desc")}
              </p>
              
              <Button
                onClick={() => navigate("/login")}
                className="w-full bg-[#0f4c75] hover:bg-[#0d3d5c] text-white py-6 text-lg group/btn"
                size="lg"
              >
                {t("landing.craftsman.button")}
                <ArrowRight className="ml-2 size-5 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>

          {/* Customer Card */}
          <Card className="group hover:scale-105 transition-all duration-300 hover:shadow-2xl bg-white/95 backdrop-blur-sm border-2 border-transparent hover:border-[#0f4c75]">
            <CardContent className="p-8 text-center">
              <div className="flex justify-center mb-6">
                <div className="bg-gradient-to-br from-[#0f4c75] to-[#1b6ca8] p-6 rounded-full group-hover:scale-110 transition-transform">
                  <Search className="size-12 text-white" />
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {t("landing.customer.title")}
              </h3>
              
              <p className="text-gray-600 mb-6 min-h-[3rem]">
                {t("landing.customer.desc")}
              </p>
              
              <Button
                onClick={() => navigate("/home")}
                className="w-full bg-[#0f4c75] hover:bg-[#0d3d5c] text-white py-6 text-lg group/btn"
                size="lg"
              >
                {t("landing.customer.button")}
                <ArrowRight className="ml-2 size-5 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl" />
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl" />
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/5 rounded-full blur-lg" />
      </div>
    </div>
  );
}
