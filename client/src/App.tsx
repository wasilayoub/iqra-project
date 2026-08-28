import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { OrgProvider } from './context/OrgContext';

// Components
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Public Pages
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Founder } from './pages/Founder';
import { Team } from './pages/Team';
import { Projects } from './pages/Projects';
import { ProjectDetail } from './pages/ProjectDetail';
import { Events } from './pages/Events';
import { Gallery } from './pages/Gallery';
import { Volunteer } from './pages/Volunteer';
import { Membership } from './pages/Membership';
import { Impact } from './pages/Impact';
import { News } from './pages/News';
import { NewsDetail } from './pages/NewsDetail';
import { Donate } from './pages/Donate';
import { Contact } from './pages/Contact';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { Terms } from './pages/Terms';

// Admin Pages
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminOverview } from './pages/admin/AdminOverview';
import { ManageSettings } from './pages/admin/ManageSettings';
import { ManageFounder } from './pages/admin/ManageFounder';
import { ManageTeam } from './pages/admin/ManageTeam';
import { ManageProjects } from './pages/admin/ManageProjects';
import { ManageEvents } from './pages/admin/ManageEvents';
import { ManageGallery } from './pages/admin/ManageGallery';
import { ManageVolunteers } from './pages/admin/ManageVolunteers';
import { ManageMembers } from './pages/admin/ManageMembers';
import { ManageNews } from './pages/admin/ManageNews';
import { ManageImpact } from './pages/admin/ManageImpact';
import { ManageMessages } from './pages/admin/ManageMessages';
import { ManageDonation } from './pages/admin/ManageDonation';
import { ManageAdmins } from './pages/admin/ManageAdmins';

// Scroll to top helper on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Public Layout
const PublicLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-teal-500 selection:text-white">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

// Protected Admin Route Guard
const ProtectedAdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
        <div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return <>{children}</>;
};

// SuperAdmin Route Guard
const SuperAdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return null;

  if (user?.role !== 'superadmin') {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return <>{children}</>;
};

export function App() {
  return (
    <AuthProvider>
      <OrgProvider>
        <Router>
          <ScrollToTop />
          <Routes>
            {/* Public Layout and Routes */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/founder" element={<Founder />} />
              <Route path="/team" element={<Team />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:slug" element={<ProjectDetail />} />
              <Route path="/events" element={<Events />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/volunteer" element={<Volunteer />} />
              <Route path="/membership" element={<Membership />} />
              <Route path="/impact" element={<Impact />} />
              <Route path="/news" element={<News />} />
              <Route path="/news/:slug" element={<NewsDetail />} />
              <Route path="/donate" element={<Donate />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<Terms />} />
            </Route>

            {/* Admin Login */}
            <Route path="/admin/login" element={<AdminLogin />} />

            {/* Protected Admin Console Routes */}
            <Route
              path="/admin"
              element={
                <ProtectedAdminRoute>
                  <AdminLayout />
                </ProtectedAdminRoute>
              }
            >
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<AdminOverview />} />

              {/* SuperAdmin Only Routes */}
              <Route path="settings" element={<SuperAdminRoute><ManageSettings /></SuperAdminRoute>} />
              <Route path="founder" element={<SuperAdminRoute><ManageFounder /></SuperAdminRoute>} />
              <Route path="donation" element={<SuperAdminRoute><ManageDonation /></SuperAdminRoute>} />
              <Route path="accounts" element={<SuperAdminRoute><ManageAdmins /></SuperAdminRoute>} />

              {/* Common Editor Routes */}
              <Route path="team" element={<ManageTeam />} />
              <Route path="projects" element={<ManageProjects />} />
              <Route path="events" element={<ManageEvents />} />
              <Route path="gallery" element={<ManageGallery />} />
              <Route path="volunteers" element={<ManageVolunteers />} />
              <Route path="members" element={<ManageMembers />} />
              <Route path="news" element={<ManageNews />} />
              <Route path="impact" element={<ManageImpact />} />
              <Route path="messages" element={<ManageMessages />} />
            </Route>

            {/* Catch-all fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </OrgProvider>
    </AuthProvider>
  );
}

export default App;
