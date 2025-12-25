import { RouteObject } from "react-router-dom";
import Dashboard from "@/pages/admin/dashboard";

export const adminRoutes: RouteObject[] = [
  {
    path: "/admin",
    element: <Dashboard />,
  },
];
