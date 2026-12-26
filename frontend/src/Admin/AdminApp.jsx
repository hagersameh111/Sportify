import { Routes, Route } from "react-router-dom";
import AdminLayout from "./layout/AdminLayout";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import AddTeamEvent from "./pages/AddTeamEvent";
import Marketplace from "./pages/Marketplace";
import ProductForm from "./pages/ProductForm";
import Gallery from "./pages/Gallery";
import Teams from "./pages/Teams";
import TeamForm from "./pages/TeamForm";
import HomeManagement from "./pages/HomeManagement";
import ComingSoon from "./pages/ComingSoon";
import EventSubmission from "./pages/EventSubmission";
import AdminGuard from "./auth/AdminGuard";
import AdminLogin from "./pages/AdminLogin";

/** Mounted at /admin/* — everything admin-related is routed from here. */
export default function AdminApp() {
  return (
    <Routes>
      <Route path="login" element={<AdminLogin />} />
      <Route element={<AdminGuard />}>
        <Route path="submit-event" element={<EventSubmission />} />
        <Route element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="events" element={<Events />} />
          <Route path="events/new" element={<AddTeamEvent />} />
          <Route path="events/:id/edit" element={<AddTeamEvent />} />
          <Route path="marketplace" element={<Marketplace />} />
          <Route path="marketplace/new" element={<ProductForm mode="new" />} />
          <Route path="marketplace/:id" element={<ProductForm mode="edit" />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="teams" element={<Teams />} />
          <Route path="teams/new" element={<TeamForm mode="new" />} />
          <Route path="teams/:id" element={<TeamForm mode="edit" />} />
          <Route path="home" element={<HomeManagement />} />
          <Route path="*" element={<ComingSoon />} />
        </Route>
      </Route>
    </Routes>
  );
}
