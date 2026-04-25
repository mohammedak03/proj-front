import { createBrowserRouter } from "react-router";
import { Landing } from "./pages/Landing";
import { Home } from "./pages/Home";
import { CraftsmanRegister } from "./pages/CraftsmanRegister";
import { CraftsmanLogin } from "./pages/CraftsmanLogin";
import { CraftsmanDashboard } from "./pages/CraftsmanDashboard";
import { AddService } from "./pages/AddService";
import { Requests } from "./pages/Requests";
import { ComplaintsReviews } from "./pages/ComplaintsReviews";
import { CustomerProfile } from "./pages/CustomerProfile";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Landing,
  },
  {
    path: "/home",
    Component: Home,
  },
  {
    path: "/register",
    Component: CraftsmanRegister,
  },
  {
    path: "/login",
    Component: CraftsmanLogin,
  },
  {
    path: "/dashboard",
    Component: CraftsmanDashboard,
  },
  {
    path: "/add-service",
    Component: AddService,
  },
  {
    path: "/requests",
    Component: Requests,
  },
  {
    path: "/complaints-reviews",
    Component: ComplaintsReviews,
  },
  {
    path: "/customer-profile",
    Component: CustomerProfile,
  },
  {
    path: "*",
    Component: NotFound,
  },
]);