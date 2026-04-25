import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, AlertTriangle, Star, MessageSquare, Filter, CheckCircle, XCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Badge } from "../components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

interface Complaint {
  id: string;
  customerName: string;
  serviceId: string;
  serviceName: string;
  complaint: string;
  date: string;
  status: "pending" | "resolved" | "rejected";
}

interface Review {
  id: string;
  customerName: string;
  serviceId: string;
  serviceName: string;
  rating: number;
  comment: string;
  date: string;
}

const mockComplaints: Complaint[] = [
  {
    id: "1",
    customerName: "Ahmed Hassan",
    serviceId: "1",
    serviceName: "Residential Plumbing",
    complaint: "The service was delayed by 2 hours without prior notice",
    date: "2026-04-20",
    status: "pending",
  },
  {
    id: "2",
    customerName: "Sara Ali",
    serviceId: "2",
    serviceName: "Electrical Repairs",
    complaint: "Quality of work was not as expected",
    date: "2026-04-18",
    status: "resolved",
  },
];

const mockReviewsData: Review[] = [
  {
    id: "1",
    customerName: "Mohammed Al-Qahtani",
    serviceId: "1",
    serviceName: "Residential Plumbing",
    rating: 5,
    comment: "Excellent service! Very professional and quick.",
    date: "2026-04-22",
  },
  {
    id: "2",
    customerName: "Fatima Nasser",
    serviceId: "2",
    serviceName: "Electrical Repairs",
    rating: 4,
    comment: "Good work, but could be faster",
    date: "2026-04-21",
  },
];

export function ComplaintsReviews() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t } = useLanguage();
  const [complaints, setComplaints] = useState<Complaint[]>(mockComplaints);
  const [reviews] = useState<Review[]>(mockReviewsData);
  const [statusFilter, setStatusFilter] = useState<string>("all");

  if (!user) {
    navigate("/login");
    return null;
  }

  const filteredComplaints = statusFilter === "all"
    ? complaints
    : complaints.filter(c => c.status === statusFilter);

  const handleResolveComplaint = (id: string) => {
    setComplaints(prev =>
      prev.map(c => c.id === id ? { ...c, status: "resolved" as const } : c)
    );
  };

  const handleRejectComplaint = (id: string) => {
    setComplaints(prev =>
      prev.map(c => c.id === id ? { ...c, status: "rejected" as const } : c)
    );
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge className="bg-yellow-500">{t("complaints.pending")}</Badge>;
      case "resolved":
        return <Badge className="bg-green-500">{t("complaints.resolved")}</Badge>;
      case "rejected":
        return <Badge className="bg-red-500">{t("complaints.rejected")}</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#0f4c75] text-white py-6">
        <div className="container mx-auto px-4">
          <Button
            variant="ghost"
            onClick={() => navigate("/dashboard")}
            className="text-white hover:bg-[#0d3d5c] mb-4"
          >
            <ArrowLeft className="size-4 mr-2" />
            {t("addService.backToDashboard")}
          </Button>
          <h1 className="text-3xl font-bold">{t("complaints.title")}</h1>
          <p className="text-blue-200 mt-1">{t("complaints.subtitle")}</p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="complaints" className="space-y-6">
          <TabsList className="grid w-full md:w-[400px] grid-cols-2">
            <TabsTrigger value="complaints" className="flex items-center gap-2">
              <AlertTriangle className="size-4" />
              {t("complaints.complaintsTab")}
            </TabsTrigger>
            <TabsTrigger value="reviews" className="flex items-center gap-2">
              <MessageSquare className="size-4" />
              {t("complaints.reviewsTab")}
            </TabsTrigger>
          </TabsList>

          {/* Complaints Tab */}
          <TabsContent value="complaints" className="space-y-4">
            {/* Filter */}
            <div className="flex items-center gap-4 mb-6">
              <Filter className="size-5 text-gray-600" />
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder={t("complaints.filterStatus")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("complaints.allStatus")}</SelectItem>
                  <SelectItem value="pending">{t("complaints.pending")}</SelectItem>
                  <SelectItem value="resolved">{t("complaints.resolved")}</SelectItem>
                  <SelectItem value="rejected">{t("complaints.rejected")}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {filteredComplaints.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <AlertTriangle className="size-12 mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-500">{t("complaints.noComplaints")}</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {filteredComplaints.map((complaint) => (
                  <Card key={complaint.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg mb-2">
                            {complaint.serviceName}
                          </CardTitle>
                          <div className="text-sm text-gray-600 space-y-1">
                            <p><span className="font-medium">{t("complaints.customer")}:</span> {complaint.customerName}</p>
                            <p><span className="font-medium">{t("complaints.date")}:</span> {complaint.date}</p>
                          </div>
                        </div>
                        {getStatusBadge(complaint.status)}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-gray-50 rounded-lg p-4 mb-4">
                        <p className="text-gray-700">{complaint.complaint}</p>
                      </div>

                      {complaint.status === "pending" && (
                        <div className="flex gap-3">
                          <Button
                            onClick={() => handleResolveComplaint(complaint.id)}
                            className="bg-green-600 hover:bg-green-700 flex items-center gap-2"
                          >
                            <CheckCircle className="size-4" />
                            {t("complaints.markResolved")}
                          </Button>
                          <Button
                            onClick={() => handleRejectComplaint(complaint.id)}
                            variant="outline"
                            className="flex items-center gap-2 text-red-600 border-red-600 hover:bg-red-50"
                          >
                            <XCircle className="size-4" />
                            {t("complaints.reject")}
                          </Button>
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
            {reviews.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <MessageSquare className="size-12 mx-auto text-gray-400 mb-4" />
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
                        <p><span className="font-medium">{t("complaints.customer")}:</span> {review.customerName}</p>
                        <p><span className="font-medium">{t("complaints.date")}:</span> {review.date}</p>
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
    </div>
  );
}
