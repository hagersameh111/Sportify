import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import LandingPage from "./Pages/LandingPage/LandingPage";
import TeamsPage from "./Pages/Teams/teams";
import TeamDetailsPage from "./Pages/Teams/TeamDetailsPage";
import EventsPage from "./Pages/Events/EventsPage";
import EventDetailsPage from "./Pages/Events/EventDetailsPage";
import SignInPage from "./Pages/Events/SignInPage";
import GuestRegistrationPage from "./Pages/Events/GuestRegistrationPage";
import Register from "./Pages/Events/Register";
import TrainingPage from "./Pages/Training/TrainingPage";
import SignupPage from "./Pages/SignupPage";
import ToursPage from "./Pages/Tours/ToursPage";
import TourDetailsPage from "./Pages/Tours/TourDetailsPage";
import TourReservationPage from "./Pages/Tours/TourReservationPage";
import GamesPage from "./Pages/Games/GamesPage";
import StoreLayout from "./Pages/Store/StoreLayout";
import StorePage from "./Pages/Store/StorePage";
import ProductDetailsPage from "./Pages/Store/ProductDetailsPage";
import CartPage from "./Pages/Store/Cart/CartPage";
import WishlistPage from "./Pages/Store/Wishlist/WishlistPage";
import NotFoundPage from "./Pages/NotFoundPage";


// Admin is lazy-loaded so it stays out of the public bundle
const AdminApp = lazy(() => import("./Admin/AdminApp"));

export default function App() {
  return (
    <div className="min-h-screen bg-surface-light">
      <Suspense fallback={null}>
        <Routes>
          <Route element={<Layout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/register" element={<Register />} />
          <Route path="/teams" element={<TeamsPage />} />
          <Route path="/teams/:id" element={<TeamDetailsPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/training" element={<TrainingPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/events/:id" element={<EventDetailsPage />} />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/guest-registration" element={<GuestRegistrationPage />} />
          <Route path="/games" element={<GamesPage />} />
          <Route path="/tours" element={<ToursPage />} />
          <Route path="/tours/:slug" element={<TourDetailsPage />} />
          <Route path="/tours/:slug/reserve" element={<TourReservationPage />} />
          <Route path="/store" element={<StoreLayout />}>
            <Route index element={<StorePage />} />
            <Route path=":id" element={<ProductDetailsPage />} />
            <Route path="cart" element={<CartPage />} />
            <Route path="wishlist" element={<WishlistPage />} />
          </Route>
          </Route>

          {/* Admin site: everything under /admin/* is handled by AdminApp */}
          <Route path="/admin/*" element={<AdminApp />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </div>
  );
}
