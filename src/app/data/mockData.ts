export interface Service {
  id: string;
  name: string;
  craftsmanName: string;
  location: string;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  available: boolean;
  serviceType: string;
  phone: string;
  address: string;
  availableDays: string[];
  availableTime: { from: string; to: string };
}

export interface ServiceRequest {
  id: string;
  serviceId: string;
  customerName: string;
  phoneNumber: string;
  address: string;
  status: "pending" | "accepted" | "rejected";
  createdAt: Date;
}

export interface Review {
  id: string;
  serviceId: string;
  customerName: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

export const mockServices: Service[] = [
  {
    id: "1",
    name: "Plumbing Services",
    craftsmanName: "Ahmed Al-Mansour",
    location: "Riyadh",
    rating: 4.8,
    reviewCount: 45,
    imageUrl: "https://images.unsplash.com/photo-1676210133055-eab6ef033ce3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbHVtYmVyJTIwZml4aW5nJTIwcGlwZXMlMjB0b29sc3xlbnwxfHx8fDE3NzUwNTI3NzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    available: true,
    serviceType: "Plumbing",
    phone: "+966 50 123 4567",
    address: "Al Malaz, Riyadh",
    availableDays: ["Sat", "Sun", "Mon", "Tue", "Wed"],
    availableTime: { from: "08:00", to: "17:00" },
  },
  {
    id: "2",
    name: "Electrical Repairs",
    craftsmanName: "Mohammed Al-Qassim",
    location: "Jeddah",
    rating: 4.9,
    reviewCount: 67,
    imageUrl: "https://images.unsplash.com/photo-1754620906571-9ba64bd3ffb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpY2lhbiUyMHdvcmtpbmclMjB3aXJpbmd8ZW58MXx8fHwxNzc1MDUyNzcxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    available: true,
    serviceType: "Electrical",
    phone: "+966 55 234 5678",
    address: "Al Hamra, Jeddah",
    availableDays: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu"],
    availableTime: { from: "09:00", to: "18:00" },
  },
  {
    id: "3",
    name: "Carpentry & Woodwork",
    craftsmanName: "Khalid Al-Dosari",
    location: "Dammam",
    rating: 4.7,
    reviewCount: 38,
    imageUrl: "https://images.unsplash.com/photo-1683115099191-51e617fc5ff1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJwZW50ZXIlMjB3b29kd29ya2luZyUyMHdvcmtzaG9wfGVufDF8fHx8MTc3NTA1MDI1NXww&ixlib=rb-4.1.0&q=80&w=1080",
    available: true,
    serviceType: "Carpentry",
    phone: "+966 56 345 6789",
    address: "Al Faisaliah, Dammam",
    availableDays: ["Sun", "Mon", "Tue", "Wed", "Thu"],
    availableTime: { from: "08:00", to: "16:00" },
  },
  {
    id: "4",
    name: "HVAC Installation & Repair",
    craftsmanName: "Abdullah Al-Harbi",
    location: "Riyadh",
    rating: 4.6,
    reviewCount: 52,
    imageUrl: "https://images.unsplash.com/photo-1545280405-f06710f1779d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxodmFjJTIwdGVjaG5pY2lhbiUyMGFpciUyMGNvbmRpdGlvbmluZ3xlbnwxfHx8fDE3NzQ5Njk0Njl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    available: true,
    serviceType: "HVAC",
    phone: "+966 50 456 7890",
    address: "Al Olaya, Riyadh",
    availableDays: ["Sat", "Sun", "Mon", "Tue", "Wed"],
    availableTime: { from: "07:00", to: "15:00" },
  },
  {
    id: "5",
    name: "Painting & Decoration",
    craftsmanName: "Salem Al-Zahrani",
    location: "Jeddah",
    rating: 4.5,
    reviewCount: 29,
    imageUrl: "https://images.unsplash.com/photo-1693985120993-e9b203ce7631?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3VzZSUyMHBhaW50ZXIlMjByb2xsZXIlMjB3YWxsfGVufDF8fHx8MTc3NTA1Mjc3N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    available: false,
    serviceType: "Painting",
    phone: "+966 55 567 8901",
    address: "Al Aziziyah, Jeddah",
    availableDays: ["Sat", "Sun", "Mon", "Wed"],
    availableTime: { from: "08:00", to: "17:00" },
  },
  {
    id: "6",
    name: "Welding & Metalwork",
    craftsmanName: "Fahad Al-Otaibi",
    location: "Dammam",
    rating: 4.9,
    reviewCount: 41,
    imageUrl: "https://images.unsplash.com/photo-1582649831749-e2d634f55cf3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWxkZXIlMjBtZXRhbHdvcmslMjB3ZWxkaW5nfGVufDF8fHx8MTc3NTA1Mjc3Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    available: true,
    serviceType: "Welding",
    phone: "+966 56 678 9012",
    address: "Al Shatie, Dammam",
    availableDays: ["Sat", "Sun", "Mon", "Tue", "Thu"],
    availableTime: { from: "07:00", to: "16:00" },
  },
];

export const mockRequests: ServiceRequest[] = [
  {
    id: "req-1",
    serviceId: "1",
    customerName: "Faisal Mohammed",
    phoneNumber: "+966 50 111 2222",
    address: "Building 23, Al Malaz District, Riyadh",
    status: "pending",
    createdAt: new Date("2026-03-30T10:30:00"),
  },
  {
    id: "req-2",
    serviceId: "1",
    customerName: "Sara Abdullah",
    phoneNumber: "+966 55 222 3333",
    address: "Villa 15, King Fahad Road, Riyadh",
    status: "pending",
    createdAt: new Date("2026-03-29T14:20:00"),
  },
  {
    id: "req-3",
    serviceId: "2",
    customerName: "Omar Hassan",
    phoneNumber: "+966 56 333 4444",
    address: "Apartment 7B, Al Hamra, Jeddah",
    status: "pending",
    createdAt: new Date("2026-03-31T09:15:00"),
  },
];

const reviewerNames = [
  "Nasser Al-Malki",
  "Layla Ahmed",
  "Tariq Youssef",
  "Sara Abdullah",
  "Omar Hassan",
  "Fatima Nasser",
  "Khaled Salem",
  "Rana Mahmoud",
  "Yousef Adel",
  "Huda Ali",
  "Faisal Mohammed",
  "Mona Khalid",
  "Adel Samir",
  "Reem Saad",
  "Walid Hamza",
];

const reviewCommentsByServiceType: Record<string, string[]> = {
  Plumbing: [
    "Excellent service. The issue was fixed quickly and everything was left clean.",
    "Professional work and clear communication from start to finish.",
    "Arrived on time and explained the repair before starting.",
    "Very efficient and respectful. I would book this service again.",
    "Solved a recurring plumbing problem that others could not fix properly.",
  ],
  Electrical: [
    "Very skilled electrician. The repair was done safely and neatly.",
    "Fast response and strong attention to detail during the installation.",
    "Explained the problem clearly and finished the work without delays.",
    "Professional and organized. Everything worked perfectly after the visit.",
    "Handled the wiring issue confidently and kept the area tidy.",
  ],
  Carpentry: [
    "Great craftsmanship and a clean final finish.",
    "The woodwork quality exceeded my expectations.",
    "Very precise measurements and smooth installation.",
    "Helpful suggestions and solid execution throughout the project.",
    "Delivered exactly what was promised with strong attention to detail.",
  ],
  HVAC: [
    "The cooling performance improved immediately after the service.",
    "Clean installation and very professional handling of the equipment.",
    "Diagnosed the issue quickly and restored the system the same day.",
    "Reliable work and clear advice on future maintenance.",
    "Arrived prepared and completed the HVAC repair efficiently.",
  ],
  Painting: [
    "Neat painting work with very clean edges and no mess left behind.",
    "The colors were applied evenly and the finish looked great.",
    "Professional attitude and careful preparation before painting.",
    "Completed the job on schedule and the result looked fresh and polished.",
    "Attention to detail was strong and the decoration work was well done.",
  ],
  Welding: [
    "Strong metalwork and a very solid final result.",
    "Professional welding with excellent precision.",
    "Finished the job safely and the structure felt durable.",
    "Very dependable craftsman with high-quality workmanship.",
    "Accurate welding and good communication throughout the process.",
  ],
};

const ratingPatterns: Record<string, number[]> = {
  "4.9": [5, 5, 5, 5, 5, 5, 4, 5, 5, 5],
  "4.8": [5, 5, 5, 4, 5, 5, 4, 5, 5, 5],
  "4.7": [5, 5, 4, 5, 4, 5, 5, 4, 5, 5],
  "4.6": [5, 4, 5, 4, 5, 4, 5, 5, 4, 5],
  "4.5": [5, 4, 5, 4, 5, 4, 4, 5, 4, 5],
};

const createReviewsForService = (
  service: Service,
  serviceIndex: number
): Review[] => {
  const comments =
    reviewCommentsByServiceType[service.serviceType] ??
    reviewCommentsByServiceType.Plumbing;
  const ratingPattern =
    ratingPatterns[service.rating.toFixed(1)] ?? ratingPatterns["4.5"];

  return Array.from({ length: service.reviewCount }, (_, reviewIndex) => {
    const day = 25 - ((reviewIndex + serviceIndex * 3) % 25);

    return {
      id: `rev-${service.id}-${reviewIndex + 1}`,
      serviceId: service.id,
      customerName:
        reviewerNames[(reviewIndex + serviceIndex * 4) % reviewerNames.length],
      rating: ratingPattern[reviewIndex % ratingPattern.length],
      comment: comments[reviewIndex % comments.length],
      createdAt: new Date(2026, 2, day),
    };
  });
};

export const mockReviews: Review[] = mockServices.flatMap((service, index) =>
  createReviewsForService(service, index)
);

export const getServiceReviews = (serviceId: string) =>
  mockReviews.filter((review) => review.serviceId === serviceId);
