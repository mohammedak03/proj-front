import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Upload } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Checkbox } from "../components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { useAuth } from "../context/AuthContext";
import { toast } from "sonner";

const DAYS = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
const SERVICE_TYPES = [
  "Plumbing",
  "Electrical",
  "Carpentry",
  "HVAC",
  "Painting",
  "Welding",
  "Other",
];

export function AddService() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    serviceName: "",
    description: "",
    phoneNumber: "",
    serviceType: "",
    address: "",
    availableDays: [] as string[],
    availableTimeFrom: "",
    availableTimeTo: "",
    media: null as File | null,
  });

  if (!user) {
    navigate("/login");
    return null;
  }

  const handleDayToggle = (day: string) => {
    setFormData((prev) => ({
      ...prev,
      availableDays: prev.availableDays.includes(day)
        ? prev.availableDays.filter((d) => d !== day)
        : [...prev.availableDays, day],
    }));
  };

  const handleMediaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, media: e.target.files[0] });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.serviceName ||
      !formData.description ||
      !formData.phoneNumber ||
      !formData.serviceType ||
      !formData.address ||
      formData.availableDays.length === 0 ||
      !formData.availableTimeFrom ||
      !formData.availableTimeTo
    ) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Mock submission
    toast.success("Service added successfully!");
    navigate("/dashboard");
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
          <h1 className="text-3xl font-bold">Add New Service</h1>
          <p className="text-blue-200 mt-1">إضافة خدمة جديدة</p>
        </div>
      </div>

      {/* Form */}
      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Service Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="serviceName">
                    Service Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="serviceName"
                    value={formData.serviceName}
                    onChange={(e) =>
                      setFormData({ ...formData, serviceName: e.target.value })
                    }
                    placeholder="e.g., Residential Plumbing"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phoneNumber">
                    Phone Number <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={(e) =>
                      setFormData({ ...formData, phoneNumber: e.target.value })
                    }
                    placeholder="+966 50 123 4567"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="serviceType">
                  Service Type <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.serviceType}
                  onValueChange={(value) =>
                    setFormData({ ...formData, serviceType: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select service type" />
                  </SelectTrigger>
                  <SelectContent>
                    {SERVICE_TYPES.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">
                  Service Description <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Describe your service, experience, and what makes you stand out..."
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">
                  Address / City <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  placeholder="e.g., Al Malaz, Riyadh"
                />
              </div>

              <div className="space-y-2">
                <Label>
                  Available Days <span className="text-red-500">*</span>
                </Label>
                <div className="grid grid-cols-4 md:grid-cols-7 gap-2">
                  {DAYS.map((day) => (
                    <div key={day} className="flex items-center space-x-2">
                      <Checkbox
                        id={day}
                        checked={formData.availableDays.includes(day)}
                        onCheckedChange={() => handleDayToggle(day)}
                      />
                      <Label
                        htmlFor={day}
                        className="text-sm font-normal cursor-pointer"
                      >
                        {day}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="timeFrom">
                    Available From <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="timeFrom"
                    type="time"
                    value={formData.availableTimeFrom}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        availableTimeFrom: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="timeTo">
                    Available To <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="timeTo"
                    type="time"
                    value={formData.availableTimeTo}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        availableTimeTo: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="media">Upload Photo or Video</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#0f4c75] transition-colors cursor-pointer">
                  <input
                    id="media"
                    type="file"
                    accept="image/*,video/*"
                    onChange={handleMediaChange}
                    className="hidden"
                  />
                  <label htmlFor="media" className="cursor-pointer">
                    <Upload className="size-8 mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-gray-600">
                      {formData.media
                        ? formData.media.name
                        : "Click to upload or drag and drop"}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      PNG, JPG, MP4 up to 10MB
                    </p>
                  </label>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate("/dashboard")}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-[#0f4c75] hover:bg-[#0d3d5c]"
                >
                  Submit Service
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
