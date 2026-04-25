import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Eye } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { Badge } from "../components/ui/badge";
import { useAuth } from "../context/AuthContext";
import { mockRequests, type ServiceRequest } from "../data/mockData";

export function Requests() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [requests] = useState<ServiceRequest[]>(mockRequests);
  const [selectedRequest, setSelectedRequest] = useState<ServiceRequest | null>(
    null
  );
  const [detailsOpen, setDetailsOpen] = useState(false);

  if (!user) {
    navigate("/login");
    return null;
  }

  const handleShowDetails = (request: ServiceRequest) => {
    setSelectedRequest(request);
    setDetailsOpen(true);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(date);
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
            Back to Dashboard
          </Button>
          <h1 className="text-3xl font-bold">Service Requests</h1>
          <p className="text-blue-200 mt-1">طلبات الخدمة</p>
        </div>
      </div>

      {/* Requests List */}
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Incoming Requests</CardTitle>
          </CardHeader>
          <CardContent>
            {requests.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500">No requests yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Desktop Table View */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                          Customer Name
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                          Phone Number
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                          Address
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                          Date
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                          Status
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {requests.map((request) => (
                        <tr key={request.id} className="hover:bg-gray-50">
                          <td className="px-4 py-3 text-sm">
                            {request.customerName}
                          </td>
                          <td className="px-4 py-3 text-sm">
                            {request.phoneNumber}
                          </td>
                          <td className="px-4 py-3 text-sm max-w-xs truncate">
                            {request.address}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-500">
                            {formatDate(request.createdAt)}
                          </td>
                          <td className="px-4 py-3">
                            <Badge
                              variant={
                                request.status === "pending"
                                  ? "secondary"
                                  : "default"
                              }
                            >
                              {request.status}
                            </Badge>
                          </td>
                          <td className="px-4 py-3">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleShowDetails(request)}
                              className="flex items-center gap-2"
                            >
                              <Eye className="size-4" />
                              Show
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Card View */}
                <div className="md:hidden space-y-4">
                  {requests.map((request) => (
                    <Card key={request.id}>
                      <CardContent className="p-4">
                        <div className="space-y-2">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-semibold">
                                {request.customerName}
                              </p>
                              <p className="text-sm text-gray-600">
                                {request.phoneNumber}
                              </p>
                            </div>
                            <Badge
                              variant={
                                request.status === "pending"
                                  ? "secondary"
                                  : "default"
                              }
                            >
                              {request.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600">
                            {request.address}
                          </p>
                          <p className="text-xs text-gray-500">
                            {formatDate(request.createdAt)}
                          </p>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleShowDetails(request)}
                            className="w-full flex items-center justify-center gap-2 mt-2"
                          >
                            <Eye className="size-4" />
                            Show Details
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Details Dialog */}
      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Request Details</DialogTitle>
            <DialogDescription>
              Full information about this service request
            </DialogDescription>
          </DialogHeader>

          {selectedRequest && (
            <div className="space-y-4 py-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Customer Name</p>
                <p className="font-medium">{selectedRequest.customerName}</p>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-1">Phone Number</p>
                <p className="font-medium">{selectedRequest.phoneNumber}</p>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-1">Address / Location</p>
                <p className="font-medium">{selectedRequest.address}</p>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-1">Request Date</p>
                <p className="font-medium">
                  {formatDate(selectedRequest.createdAt)}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-1">Status</p>
                <Badge
                  variant={
                    selectedRequest.status === "pending"
                      ? "secondary"
                      : "default"
                  }
                >
                  {selectedRequest.status}
                </Badge>
              </div>

              <div className="flex gap-2 pt-4">
                <Button className="flex-1 bg-green-600 hover:bg-green-700">
                  Accept Request
                </Button>
                <Button
                  variant="destructive"
                  className="flex-1"
                >
                  Decline
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
