import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { PlaceholderPage } from "./pages/PlaceholderPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/spaces"
            element={
              <PlaceholderPage
                title="Explore Shared Spaces"
                description="Browse and filter verified rooms and apartments by budget, location, room type, gender preference, and amenities."
                badge="Tenant Discovery"
              />
            }
          />
          <Route
            path="/roommates"
            element={
              <PlaceholderPage
                title="Roommate Compatibility"
                description="View compatibility scores and lifestyle profiles to find roommates who match your schedule and preferences."
                badge="Matching Engine"
              />
            }
          />
          <Route
            path="/owner"
            element={
              <PlaceholderPage
                title="Property Owner Dashboard"
                description="Add and edit property listings, manage rooms and availability dates, and approve or reject booking requests."
                badge="Owner Portal"
              />
            }
          />
          <Route
            path="/admin"
            element={
              <PlaceholderPage
                title="Admin Management Console"
                description="Approve property listings, verify user profiles, manage amenities, monitor disputes, and review platform KPIs."
                badge="Admin Console"
              />
            }
          />
          <Route
            path="/login"
            element={
              <PlaceholderPage
                title="Sign In"
                description="Sign in to your tenant, owner, or admin account."
                badge="Authentication"
              />
            }
          />
          <Route
            path="/register"
            element={
              <PlaceholderPage
                title="Create Your Account"
                description="Register as a tenant or property owner and complete your lifestyle or property profile."
                badge="Onboarding"
              />
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
