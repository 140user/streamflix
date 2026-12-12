import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PrivacyNotice from './components/PrivacyNotice';
import FloatingContact from './components/FloatingContact';
import HomePage from './pages/HomePage';
import CataloguePage from './pages/CataloguePage';
import VideoDetailPage from './pages/VideoDetailPage';
import MyListPage from './pages/MyListPage';
import AdminPage from './pages/AdminPage';
import { LoginPage, RegisterPage } from './pages/AuthPages';

function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading } = useAuth();
  if (loading) return <p className="container" style={{ padding: '2rem 1rem' }}>Chargement...</p>;
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalogue" element={<CataloguePage />} />
          <Route path="/video/:id" element={<VideoDetailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/ma-liste" element={
            <ProtectedRoute><MyListPage /></ProtectedRoute>
          } />
          <Route path="/admin" element={
            <ProtectedRoute adminOnly><AdminPage /></ProtectedRoute>
          } />
        </Routes>
        <Footer />
        <PrivacyNotice />
        <FloatingContact />
      </BrowserRouter>
    </AuthProvider>
  );
}
