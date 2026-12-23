import { Outlet } from "react-router-dom";
import { BuilderProvider } from "@/contexts/BuilderContext";

/**
 * Website-builder state (and its call to the builder API) is only needed on the
 * builder and dashboard pages, so it no longer loads for every site visitor.
 */
export default function BuilderLayout() {
  return (
    <BuilderProvider>
      <Outlet />
    </BuilderProvider>
  );
}
