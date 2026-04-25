import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";

type Language = "en" | "ar";

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Landing Page
    "landing.craftsman.title": "I'm a Craftsman",
    "landing.craftsman.desc": "Offer your services and grow your business",
    "landing.craftsman.button": "Get Started as Craftsman",
    "landing.customer.title": "I'm a Customer",
    "landing.customer.desc": "Find the right craftsman for your needs",
    "landing.customer.button": "Browse Services",
    "landing.welcome": "Welcome to",
    "landing.platform": "Craftsmanship Community",
    "landing.subtitle": "Connecting Local Expertise with Customer Needs",

    // Common
    "common.login": "Login",
    "common.register": "Register",
    "common.logout": "Logout",
    "common.cancel": "Cancel",
    "common.submit": "Submit",
    "common.save": "Save",
    "common.delete": "Delete",
    "common.edit": "Edit",
    "common.search": "Search",
    "common.filter": "Filter",
    "common.back": "Back",
    "common.viewDetails": "View Details",
    "common.show": "Show",

    // Navbar
    "nav.searchPlaceholder": "Search services or craftsmen...",
    "nav.loginRegister": "Login / Register",

    // Home Page
    "home.title": "Find Skilled Craftsmen Near You",
    "home.subtitle": "Connecting Local Expertise with Customer Needs",
    "home.filterBy": "Filter by City:",
    "home.allCities": "All Cities",
    "home.availableServices": "Available Services",
    "home.noServices": "No services found matching your criteria.",
    "home.serviceRequest": "Service Request",
    "home.unavailable": "Unavailable",
    "home.reviews": "reviews",
    "home.by": "by",

    // Service Request Dialog
    "serviceRequest.title": "Request Service",
    "serviceRequest.service": "Service:",
    "serviceRequest.fullName": "Full Name",
    "serviceRequest.fullNamePlaceholder": "Enter your full name",
    "serviceRequest.phoneNumber": "Phone Number",
    "serviceRequest.phoneNumberPlaceholder": "+966 50 123 4567",
    "serviceRequest.address": "Address / Location",
    "serviceRequest.addressPlaceholder": "Enter your address",
    "serviceRequest.success": "Service request submitted successfully!",
    "serviceRequest.error": "Please fill in all fields",

    // Review Dialog
    "review.title": "Submit Review",
    "review.shareExperience": "Share your experience with",
    "review.customerName": "Your Name",
    "review.customerNamePlaceholder": "Enter your name",
    "review.rating": "Rating",
    "review.feedback": "Feedback",
    "review.feedbackPlaceholder": "Share your experience...",
    "review.success": "Review submitted successfully!",
    "review.error": "Please fill in all fields",

    // Auth Pages
    "auth.craftsmanLogin": "Craftsman Login",
    "auth.craftsmanRegister": "Craftsman Registration",
    "auth.fullName": "Full Name",
    "auth.emailOrPhone": "Email or Phone Number",
    "auth.emailOrPhonePlaceholder": "email@example.com or +966 50 123 4567",
    "auth.password": "Password",
    "auth.passwordPlaceholder": "Enter password",
    "auth.confirmPassword": "Confirm Password",
    "auth.confirmPasswordPlaceholder": "Confirm password",
    "auth.loginButton": "Login",
    "auth.registerButton": "Register",
    "auth.alreadyAccount": "Already have an account?",
    "auth.noAccount": "Don't have an account?",
    "auth.loginHere": "Login here",
    "auth.registerHere": "Register here",
    "auth.loginSuccess": "Login successful!",
    "auth.registerSuccess": "Registration successful!",
    "auth.loginFailed": "Login failed",
    "auth.registerFailed": "Registration failed",
    "auth.passwordMismatch": "Passwords do not match",

    // Dashboard
    "dashboard.title": "Dashboard",
    "dashboard.welcome": "Welcome",
    "dashboard.myServices": "My Services",
    "dashboard.requests": "Requests",
    "dashboard.addService": "Add Service",
    "dashboard.noServices": "You haven't added any services yet.",
    "dashboard.noServicesDesc": "Click 'Add Service' to get started.",
    "dashboard.available": "Available",
    "dashboard.unavailable": "Unavailable",
    "dashboard.recentReviews": "Recent Reviews",
    "dashboard.addReview": "Add Review",
    "dashboard.noReviews": "No reviews yet.",
    "dashboard.availabilityUpdated": "Service availability updated",
    "dashboard.serviceDeleted": "Service deleted successfully",

    // Add Service Page
    "addService.title": "Add New Service",
    "addService.backToDashboard": "Back to Dashboard",
    "addService.serviceDetails": "Service Details",
    "addService.serviceName": "Service Name",
    "addService.serviceNamePlaceholder": "e.g., Residential Plumbing",
    "addService.phoneNumber": "Phone Number",
    "addService.serviceType": "Service Type",
    "addService.selectServiceType": "Select service type",
    "addService.address": "Address / City",
    "addService.addressPlaceholder": "e.g., Al Malaz, Riyadh",
    "addService.availableDays": "Available Days",
    "addService.availableFrom": "Available From",
    "addService.availableTo": "Available To",
    "addService.uploadMedia": "Upload Photo or Video",
    "addService.uploadText": "Click to upload or drag and drop",
    "addService.uploadDesc": "PNG, JPG, MP4 up to 10MB",
    "addService.submitButton": "Submit Service",
    "addService.success": "Service added successfully!",
    "addService.error": "Please fill in all required fields",
    "addService.required": "*",

    // Requests Page
    "requests.title": "Service Requests",
    "requests.incoming": "Incoming Requests",
    "requests.noRequests": "No requests yet.",
    "requests.customerName": "Customer Name",
    "requests.phoneNumber": "Phone Number",
    "requests.address": "Address",
    "requests.date": "Date",
    "requests.status": "Status",
    "requests.action": "Action",
    "requests.details": "Request Details",
    "requests.fullInfo": "Full information about this service request",
    "requests.requestDate": "Request Date",
    "requests.accept": "Accept Request",
    "requests.decline": "Decline",
    "requests.pending": "pending",

    // Service Types
    "serviceType.plumbing": "Plumbing",
    "serviceType.electrical": "Electrical",
    "serviceType.carpentry": "Carpentry",
    "serviceType.hvac": "HVAC",
    "serviceType.painting": "Painting",
    "serviceType.welding": "Welding",
    "serviceType.other": "Other",

    // Days
    "day.sat": "Sat",
    "day.sun": "Sun",
    "day.mon": "Mon",
    "day.tue": "Tue",
    "day.wed": "Wed",
    "day.thu": "Thu",
    "day.fri": "Fri",

    // 404
    "notFound.title": "Page Not Found",
    "notFound.description": "The page you're looking for doesn't exist.",
    "notFound.goHome": "Go to Home",

    // Help & Support
    "help.title": "Help & Support",
    "help.description": "We're here to help! Contact us through any of the methods below.",
    "help.needHelp": "Need Help?",
    "help.phone": "Phone",
    "help.email": "Email",
    "help.whatsapp": "WhatsApp",
    "help.chat": "Live Chat",
    "help.sendMessage": "Send us a message",
    "help.yourName": "Your Name",
    "help.namePlaceholder": "Enter your name",
    "help.yourEmail": "Your Email",
    "help.emailPlaceholder": "Enter your email",
    "help.message": "Message",
    "help.messagePlaceholder": "How can we help you?",
    "help.success": "Message sent successfully! We'll get back to you soon.",
    "help.error": "Please fill in all fields",

    // Complaints & Reviews Management
    "complaints.title": "Complaints & Reviews",
    "complaints.subtitle": "إدارة الشكاوى والتقييمات",
    "complaints.complaintsTab": "Complaints",
    "complaints.reviewsTab": "All Reviews",
    "complaints.filterStatus": "Filter by Status",
    "complaints.allStatus": "All Status",
    "complaints.pending": "Pending",
    "complaints.resolved": "Resolved",
    "complaints.rejected": "Rejected",
    "complaints.noComplaints": "No complaints to show",
    "complaints.customer": "Customer",
    "complaints.date": "Date",
    "complaints.markResolved": "Mark as Resolved",
    "complaints.reject": "Reject",

    // Customer Profile
    "customer.myProfile": "My Profile",
    "customer.manageRequests": "Manage your service requests and reviews",
    "customer.myRequests": "My Requests",
    "customer.myReviews": "My Reviews",
    "customer.noRequests": "You haven't made any service requests yet",
    "customer.browseServices": "Browse Services",
    "customer.craftsman": "Craftsman",
    "customer.accepted": "Accepted",
    "customer.completed": "Completed",
    "customer.rejected": "Rejected",
    "customer.inProgress": "Service in progress",
    "customer.reviewsGiven": "Reviews You've Given",

    // Add Service Description
    "addService.description": "Service Description",
    "addService.descriptionPlaceholder": "Describe your service, experience, and what makes you stand out...",
  },
  ar: {
    // Landing Page
    "landing.craftsman.title": "أنا حرفي",
    "landing.craftsman.desc": "قدم خدماتك وطور عملك",
    "landing.craftsman.button": "ابدأ كحرفي",
    "landing.customer.title": "أنا زبون",
    "landing.customer.desc": "ابحث عن الحرفي المناسب لاحتياجاتك",
    "landing.customer.button": "تصفح الخدمات",
    "landing.welcome": "مرحباً بك في",
    "landing.platform": "مجتمع الحرفيين",
    "landing.subtitle": "نربط الخبرة المحلية باحتياجات العملاء",

    // Common
    "common.login": "تسجيل الدخول",
    "common.register": "تسجيل",
    "common.logout": "تسجيل الخروج",
    "common.cancel": "إلغاء",
    "common.submit": "إرسال",
    "common.save": "حفظ",
    "common.delete": "حذف",
    "common.edit": "تعديل",
    "common.search": "بحث",
    "common.filter": "تصفية",
    "common.back": "رجوع",
    "common.viewDetails": "عرض التفاصيل",
    "common.show": "عرض",

    // Navbar
    "nav.searchPlaceholder": "ابحث عن خدمات أو حرفيين...",
    "nav.loginRegister": "تسجيل الدخول / التسجيل",

    // Home Page
    "home.title": "ابحث عن حرفيين ماهرين بالقرب منك",
    "home.subtitle": "نربط الخبرة المحلية باحتياجات العملاء",
    "home.filterBy": "تصفية حسب المدينة:",
    "home.allCities": "جميع المدن",
    "home.availableServices": "الخدمات المتاحة",
    "home.noServices": "لم يتم العثور على خدمات تطابق معاييرك.",
    "home.serviceRequest": "طلب خدمة",
    "home.unavailable": "غير متاح",
    "home.reviews": "تقييم",
    "home.by": "بواسطة",

    // Service Request Dialog
    "serviceRequest.title": "طلب خدمة",
    "serviceRequest.service": "الخدمة:",
    "serviceRequest.fullName": "الاسم الكامل",
    "serviceRequest.fullNamePlaceholder": "أدخل اسمك الكامل",
    "serviceRequest.phoneNumber": "رقم الهاتف",
    "serviceRequest.phoneNumberPlaceholder": "+966 50 123 4567",
    "serviceRequest.address": "العنوان / الموقع",
    "serviceRequest.addressPlaceholder": "أدخل عنوانك",
    "serviceRequest.success": "تم إرسال طلب الخدمة بنجاح!",
    "serviceRequest.error": "يرجى ملء جميع الحقول",

    // Review Dialog
    "review.title": "إرسال تقييم",
    "review.shareExperience": "شارك تجربتك مع",
    "review.customerName": "اسمك",
    "review.customerNamePlaceholder": "أدخل اسمك",
    "review.rating": "التقييم",
    "review.feedback": "التعليق",
    "review.feedbackPlaceholder": "شارك تجربتك...",
    "review.success": "تم إرسال التقييم بنجاح!",
    "review.error": "يرجى ملء جميع الحقول",

    // Auth Pages
    "auth.craftsmanLogin": "تسجيل دخول الحرفي",
    "auth.craftsmanRegister": "تسجيل حرفي جديد",
    "auth.fullName": "الاسم الكامل",
    "auth.emailOrPhone": "البريد الإلكتروني أو رقم الهاتف",
    "auth.emailOrPhonePlaceholder": "example@email.com أو +966 50 123 4567",
    "auth.password": "كلمة المرور",
    "auth.passwordPlaceholder": "أدخل كلمة المرور",
    "auth.confirmPassword": "تأكيد كلمة المرور",
    "auth.confirmPasswordPlaceholder": "أكد كلمة المرور",
    "auth.loginButton": "تسجيل الدخول",
    "auth.registerButton": "تسجيل",
    "auth.alreadyAccount": "لديك حساب بالفعل؟",
    "auth.noAccount": "ليس لديك حساب؟",
    "auth.loginHere": "سجل الدخول هنا",
    "auth.registerHere": "سجل هنا",
    "auth.loginSuccess": "تم تسجيل الدخول بنجاح!",
    "auth.registerSuccess": "تم التسجيل بنجاح!",
    "auth.loginFailed": "فشل تسجيل الدخول",
    "auth.registerFailed": "فشل التسجيل",
    "auth.passwordMismatch": "كلمات المرور غير متطابقة",

    // Dashboard
    "dashboard.title": "لوحة التحكم",
    "dashboard.welcome": "مرحباً",
    "dashboard.myServices": "خدماتي",
    "dashboard.requests": "الطلبات",
    "dashboard.addService": "إضافة خدمة",
    "dashboard.noServices": "لم تقم بإضافة أي خدمات بعد.",
    "dashboard.noServicesDesc": "انقر على 'إضافة خدمة' للبدء.",
    "dashboard.available": "متاح",
    "dashboard.unavailable": "غير متاح",
    "dashboard.recentReviews": "التقييمات الأخيرة",
    "dashboard.addReview": "إضافة تقييم",
    "dashboard.noReviews": "لا توجد تقييمات بعد.",
    "dashboard.availabilityUpdated": "تم تحديث توفر الخدمة",
    "dashboard.serviceDeleted": "تم حذف الخدمة بنجاح",

    // Add Service Page
    "addService.title": "إضافة خدمة جديدة",
    "addService.backToDashboard": "العودة إلى لوحة التحكم",
    "addService.serviceDetails": "تفاصيل الخدمة",
    "addService.serviceName": "اسم الخدمة",
    "addService.serviceNamePlaceholder": "مثال: سباكة منزلية",
    "addService.phoneNumber": "رقم الهاتف",
    "addService.serviceType": "نوع الخدمة",
    "addService.selectServiceType": "اختر نوع الخدمة",
    "addService.address": "العنوان / المدينة",
    "addService.addressPlaceholder": "مثال: المالز، الرياض",
    "addService.availableDays": "الأيام المتاحة",
    "addService.availableFrom": "متاح من",
    "addService.availableTo": "متاح إلى",
    "addService.uploadMedia": "رفع صورة أو فيديو",
    "addService.uploadText": "انقر للرفع أو اسحب وأفلت",
    "addService.uploadDesc": "PNG، JPG، MP4 حتى 10 ميجابايت",
    "addService.submitButton": "إرسال الخدمة",
    "addService.success": "تم إضافة الخدمة بنجاح!",
    "addService.error": "يرجى ملء جميع الحقول المطلوبة",
    "addService.required": "*",

    // Requests Page
    "requests.title": "طلبات الخدمة",
    "requests.incoming": "الطلبات الواردة",
    "requests.noRequests": "لا توجد طلبات بعد.",
    "requests.customerName": "اسم العميل",
    "requests.phoneNumber": "رقم الهاتف",
    "requests.address": "العنوان",
    "requests.date": "التاريخ",
    "requests.status": "الحالة",
    "requests.action": "الإجراء",
    "requests.details": "تفاصيل الطلب",
    "requests.fullInfo": "المعلومات الكاملة حول طلب الخدمة",
    "requests.requestDate": "تاريخ الطلب",
    "requests.accept": "قبول الطلب",
    "requests.decline": "رفض",
    "requests.pending": "قيد الانتظار",

    // Service Types
    "serviceType.plumbing": "سباكة",
    "serviceType.electrical": "كهرباء",
    "serviceType.carpentry": "نجارة",
    "serviceType.hvac": "تكييف وتبريد",
    "serviceType.painting": "دهان",
    "serviceType.welding": "لحام",
    "serviceType.other": "أخرى",

    // Days
    "day.sat": "السبت",
    "day.sun": "الأحد",
    "day.mon": "الإثنين",
    "day.tue": "الثلاثاء",
    "day.wed": "الأربعاء",
    "day.thu": "الخميس",
    "day.fri": "الجمعة",

    // 404
    "notFound.title": "الصفحة غير موجودة",
    "notFound.description": "الصفحة التي تبحث عنها غير موجودة.",
    "notFound.goHome": "العودة إلى الرئيسية",

    // Help & Support
    "help.title": "المساعدة والدعم",
    "help.description": "نحن هنا للمساعدة! تواصل معنا من خلال أي من الطرق أدناه.",
    "help.needHelp": "تحتاج مساعدة؟",
    "help.phone": "الهاتف",
    "help.email": "البريد الإلكتروني",
    "help.whatsapp": "واتساب",
    "help.chat": "محادثة مباشرة",
    "help.sendMessage": "أرسل لنا رسالة",
    "help.yourName": "اسمك",
    "help.namePlaceholder": "أدخل اسمك",
    "help.yourEmail": "بريدك الإلكتروني",
    "help.emailPlaceholder": "أدخل بريدك الإلكتروني",
    "help.message": "الرسالة",
    "help.messagePlaceholder": "كيف يمكننا مساعدتك؟",
    "help.success": "تم إرسال الرسالة بنجاح! سنرد عليك قريباً.",
    "help.error": "يرجى ملء جميع الحقول",

    // Complaints & Reviews Management
    "complaints.title": "الشكاوى والتقييمات",
    "complaints.subtitle": "Complaints & Reviews Management",
    "complaints.complaintsTab": "الشكاوى",
    "complaints.reviewsTab": "جميع التقييمات",
    "complaints.filterStatus": "تصفية حسب الحالة",
    "complaints.allStatus": "جميع الحالات",
    "complaints.pending": "قيد الانتظار",
    "complaints.resolved": "تم الحل",
    "complaints.rejected": "مرفوض",
    "complaints.noComplaints": "لا توجد شكاوى للعرض",
    "complaints.customer": "العميل",
    "complaints.date": "التاريخ",
    "complaints.markResolved": "وضع علامة كمحلول",
    "complaints.reject": "رفض",

    // Customer Profile
    "customer.myProfile": "ملفي الشخصي",
    "customer.manageRequests": "إدارة طلبات الخدمة والتقييمات الخاصة بك",
    "customer.myRequests": "طلباتي",
    "customer.myReviews": "تقييماتي",
    "customer.noRequests": "لم تقم بأي طلبات خدمة بعد",
    "customer.browseServices": "تصفح الخدمات",
    "customer.craftsman": "الحرفي",
    "customer.accepted": "مقبول",
    "customer.completed": "مكتمل",
    "customer.rejected": "مرفوض",
    "customer.inProgress": "الخدمة قيد التنفيذ",
    "customer.reviewsGiven": "التقييمات التي قدمتها",

    // Add Service Description
    "addService.description": "وصف الخدمة",
    "addService.descriptionPlaceholder": "صف خدمتك، خبرتك، وما يميزك...",
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    // Apply RTL/LTR to document
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = language;
    
    // Apply font family
    if (language === "ar") {
      document.documentElement.style.fontFamily = "'Tajawal', sans-serif";
    } else {
      document.documentElement.style.fontFamily = "'Inter', sans-serif";
    }
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "ar" : "en"));
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        toggleLanguage,
        t,
        isRTL: language === "ar",
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
