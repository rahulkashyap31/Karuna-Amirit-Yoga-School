import React from 'react';
import { HashRouter, Route, Routes, Outlet } from 'react-router-dom';
import { CMSProvider } from './context/CMSContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DeveloperPopup } from './components/DeveloperPopup';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { BlogListPage } from './pages/BlogListPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { AttendanceCheckInPage } from './pages/AttendanceCheckInPage';
import { WPAdminLayout } from './admin/WPAdminLayout';

const PublicLayout: React.FC = () => (
  <div className="min-h-screen flex flex-col bg-[#FAF7F2]">
    <Navbar />
    <main className="flex-1">
      <Outlet />
    </main>
    <Footer />
    <WhatsAppFloat />
    <DeveloperPopup />
  </div>
);

export function App() {
  return (
    <CMSProvider>
      <HashRouter>
        <Routes>
          {/* WordPress-Style Admin Dashboard */}
          <Route path="/wp-admin" element={<WPAdminLayout />} />
          <Route path="/admin" element={<WPAdminLayout />} />

          {/* Public Himalayan Yoga School Website */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/courses/:slug" element={<CourseDetailPage />} />
            <Route path="/blog" element={<BlogListPage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />
            <Route path="/attendance-checkin" element={<AttendanceCheckInPage />} />
            <Route path="*" element={<HomePage />} />
          </Route>
        </Routes>
      </HashRouter>
    </CMSProvider>
  );
}

export default App;
