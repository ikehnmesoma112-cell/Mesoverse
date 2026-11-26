import { Navigate, Route, Routes } from 'react-router-dom';
import SiteLayout from './layouts/SiteLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import MyUniversePage from './pages/MyUniversePage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import InsideMesoVersePage from './pages/InsideMesoVersePage';
import JournalPostPage from './pages/JournalPostPage';
import CurrentlyBuildingPage from './pages/CurrentlyBuildingPage';
import MyJourneyPage from './pages/MyJourneyPage';
import ContactPage from './pages/ContactPage';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/my-universe" element={<MyUniversePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="/inside-mesoverse" element={<InsideMesoVersePage />} />
        <Route path="/inside-mesoverse/:slug" element={<JournalPostPage />} />
        <Route path="/currently-building" element={<CurrentlyBuildingPage />} />
        <Route path="/my-journey" element={<MyJourneyPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/admin/*" element={<AdminDashboardPage />} />
    </Routes>
  );
}
