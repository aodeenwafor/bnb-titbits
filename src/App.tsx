import { Routes, Route, Navigate } from 'react-router-dom';
import { UserDataProvider } from './contexts/UserDataContext';
import { RequireAccess, RequireAdmin } from './components/guards';

// Marketing
import { MarketingLayout } from './layouts/MarketingLayout';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/auth/LoginPage';
import { SignupPage } from './pages/auth/SignupPage';
import { ResetPasswordPage } from './pages/auth/ResetPasswordPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { CheckoutSuccessPage } from './pages/CheckoutSuccessPage';

// Member area
import { DashboardLayout } from './layouts/DashboardLayout';
import { DashboardPage } from './pages/app/DashboardPage';
import { CategoryPage } from './pages/app/CategoryPage';
import { ResourcePage } from './pages/app/ResourcePage';
import { DownloadsPage } from './pages/app/DownloadsPage';
import { VideosPage } from './pages/app/VideosPage';
import { ToolsPage } from './pages/app/ToolsPage';
import { ResourcesPage } from './pages/app/ResourcesPage';
import { BookmarksPage } from './pages/app/BookmarksPage';
import { AnnouncementsPage } from './pages/app/AnnouncementsPage';
import { ProfilePage } from './pages/app/ProfilePage';
import { SearchPage } from './pages/app/SearchPage';

// Admin
import { AdminLayout } from './layouts/AdminLayout';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminContentPage } from './pages/admin/AdminContentPage';
import { AdminUsersPage } from './pages/admin/AdminUsersPage';
import { AdminPaymentsPage } from './pages/admin/AdminPaymentsPage';
import { AdminAnnouncementsPage } from './pages/admin/AdminAnnouncementsPage';

import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <Routes>
      {/* Marketing + auth */}
      <Route element={<MarketingLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/checkout/success" element={<CheckoutSuccessPage />} />
      </Route>

      {/* Member area — requires lifetime access */}
      <Route
        path="/app"
        element={
          <RequireAccess>
            <UserDataProvider>
              <DashboardLayout />
            </UserDataProvider>
          </RequireAccess>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="category/:slug" element={<CategoryPage />} />
        <Route path="resource/:categorySlug/:slug" element={<ResourcePage />} />
        <Route path="downloads" element={<DownloadsPage />} />
        <Route path="videos" element={<VideosPage />} />
        <Route path="tools" element={<ToolsPage />} />
        <Route path="resources" element={<ResourcesPage />} />
        <Route path="bookmarks" element={<BookmarksPage />} />
        <Route path="announcements" element={<AnnouncementsPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>

      {/* Admin */}
      <Route
        path="/admin"
        element={
          <RequireAdmin>
            <AdminLayout />
          </RequireAdmin>
        }
      >
        <Route index element={<AdminDashboardPage />} />
        <Route path="content" element={<AdminContentPage />} />
        <Route path="users" element={<AdminUsersPage />} />
        <Route path="payments" element={<AdminPaymentsPage />} />
        <Route path="announcements" element={<AdminAnnouncementsPage />} />
      </Route>

      <Route path="/404" element={<NotFoundPage />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}
