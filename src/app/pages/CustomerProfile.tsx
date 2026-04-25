import { useState } from "react";
import { useNavigate } from "react-router";
import { User, Star, MessageSquare, Clock, CheckCircle, XCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { ReviewDialog } from "../components/ReviewDialog";
import { Navbar } from "../components/Navbar";
import { useLanguage } from "../context/LanguageContext";

interface ServiceRequest {
  id: string;
  serviceId: string;
  serviceName: string;
  craftsmanName: string;
  date: string;
  status: "pending" | "accepted" | "completed" | "rejected";
  hasReview: boolean;
}

interface CustomerReview {
  id: string;
  serviceId: string;
  serviceName: string;
  craftsmanName: string;
  rating: number;
  comment: string;
  date: string;
}

const mockRequests: ServiceRequest[] = [
  {
    id: "1",
    serviceId: "1",
    serviceName: "Residential Plumbing",
    craftsmanName: "Ahmed Al-Mansour",
    date: "2026-04-22",
    status: "completed",
    hasReview: false,
  },
  {
    id: "2",
    serviceId: "2",
    serviceName: "Electrical Repairs",
    craftsmanName: "Khalid Hassan",
    date: "2026-04-20",
    status: "accepted",
    hasReview: false,
  },
  {
    id: "3",
    serviceId: "3",
    serviceName: "Wood Furniture",
    craftsmanName: "Omar Rashid",
    date: "2026-04-18",
    status: "pending",
    hasReview: false,
  },
];

const mockCustomerReviews: CustomerReview[] = [
  {
    id: "1",
    serviceId: "4",
    serviceName: "HVAC Service",
    craftsmanName: "Mohammed Ali",
    rating: 5,
    comment: "Excellent service! Very professional and punctual.",
    date: "2026-04-15",
  },
];

export function CustomerProfile() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [requests] = useState<ServiceRequest[]>(mockRequests);
  const [reviews] = useState<CustomerReview[]>(mockCustomerReviews);
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [selectedServiceName, setSelectedServiceName] = useState("");

  const handleAddReview = (serviceName: string) => {
    setSelectedServiceName(serviceName);
    setReviewDialogOpen(true);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <Badge className="bg-yellow-500 flex items-center gap-1">
            <Clock className="size-3" />
            {t("requests.pending")}
          </Badge>
        );
      case "accepted":
        return (
          <Badge className="bg-blue-500 flex items-center gap-1">
            <CheckCircle className="size-3" />
            {t("customer.accepted")}
          </Badge>
        );
      case "completed":
        return (
          <Badge className="bg-green-500 flex items-center gap-1">
            <CheckCircle className="size-3" />
            {t("customer.completed")}
          </Badge>
        );
      case "rejected":
        return (
          <Badge className="bg-red-500 flex items-center gap-1">
            <XCircle className="size-3" />
            {t("customer.rejected")}
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onSearch={() => {}} searchValue="" />

      {/* Profile Header */}
      <div className="bg-gradient-to-r from-[#0f4c75] to-[#1b6ca8] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-6">
            <Avatar className="size-24 border-4 border-white">
              <AvatarFallback className="bg-white text-[#0f4c75] text-2xl font-bold">
                <User className="size-12" />
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-3xl font-bold mb-2">{t("customer.myProfile")}</h1>
              <p className="text-blue-100">{t("customer.manageRequests")}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="requests" className="space-y-6">
          <TabsList className="grid w-full md:w-[400px] grid-cols-2">
            <TabsTrigger value="requests" className="flex items-center gap-2">
              <MessageSquare className="size-4" />
              {t("customer.myRequests")}
            </TabsTrigger>
            <TabsTrigger value="reviews" className="flex items-center gap-2">
              <Star className="size-4" />
              {t("customer.myReviews")}
            </TabsTrigger>
          </TabsList>

          {/* Requests Tab */}
          <TabsContent value="requests" className="space-y-4">
            {requests.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <MessageSquare className="size-12 mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-500">{t("customer.noRequests")}</p>
                  <Button
                    onClick={() => navigate("/")}
                    className="mt-4 bg-[#0f4c75] hover:bg-[#0d3d5c]"
                  >
                    {t("customer.browseServices")}
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {requests.map((request) => (
                  <Card key={request.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg mb-2">
                            {request.serviceName}
                          </CardTitle>
                          <div className="text-sm text-gray-600 space-y-1">
                            <p>
                              <span className="font-medium">{t("customer.craftsman")}:</span>{" "}
                              {request.craftsmanName}
                            </p>
                            <p>
                              <span className="font-medium">{t("requests.date")}:</span>{" "}
                              {request.date}
                            </p>
                          </div>
                        </div>
                        {getStatusBadge(request.status)}
                      </div>
                    </CardHeader>
                    <CardContent>
                      {request.status === "completed" && !request.hasReview && (
                        <Button
                          onClick={() => handleAddReview(request.serviceName)}
                          className="bg-[#0f4c75] hover:bg-[#0d3d5c] flex items-center gap-2"
                        >
                          <Star className="size-4" />
                          {t("dashboard.addReview")}
                        </Button>
                      )}
                      {request.status === "accepted" && (
                        <div className="text-sm text-blue-600 font-medium">
                          {t("customer.inProgress")}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews" className="space-y-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">{t("customer.reviewsGiven")}</h2>
              <Button
                onClick={() => setReviewDialogOpen(true)}
                className="bg-[#0f4c75] hover:bg-[#0d3d5c] flex items-center gap-2"
              >
                <Star className="size-4" />
                {t("dashboard.addReview")}
              </Button>
            </div>

            {reviews.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <Star className="size-12 mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-500">{t("dashboard.noReviews")}</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {reviews.map((review) => (
                  <Card key={review.id}>
                    <CardHeader>
                      <CardTitle className="text-lg">{review.serviceName}</CardTitle>
                      <div className="text-sm text-gray-600 space-y-1">
                        <p>
                          <span className="font-medium">{t("customer.craftsman")}:</span>{" "}
                          {review.craftsmanName}
                        </p>
                        <p>
                          <span className="font-medium">{t("complaints.date")}:</span>{" "}
                          {review.date}
                        </p>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-2 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`size-5 ${
                              i < review.rating
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                        <span className="ml-2 font-medium">{review.rating}/5</span>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-gray-700">{review.comment}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Review Dialog */}
      <ReviewDialog
        serviceName={selectedServiceName}
        open={reviewDialogOpen}
        onOpenChange={setReviewDialogOpen}
      />
    </div>
  );
}
