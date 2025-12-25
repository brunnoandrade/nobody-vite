import { useRoutes } from "react-router-dom";
import { adminRoutes } from "./admin.routes";

export function AppRoutes() {
  return useRoutes([...adminRoutes]);
}
