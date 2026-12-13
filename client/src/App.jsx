import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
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
import SeoHead from './components/SeoHead';

function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="container" style={{ padding: '2rem 1.25rem' }}>Vérification de session...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/" replace />;
  return children;
}

function NotFoundPage() {
  return (
    <main id="main-content" className="container" style={{ padding: '4rem 1.25rem', textAlign: 'center' }}>
      <SeoHead title="Page introuvable (404)" noindex />
      <h1 style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>Page introuvable (404)</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
        La page que vous recherchez n'existe pas ou a été déplacée.
      </p>
      <Link to="/" className="btn btn-primary">
        Retourner à l'accueil
      </Link>
    </main>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <a href="#main-content" className="skip-link">
          Aller au contenu principal
        </a>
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
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <Footer />
        <PrivacyNotice />
        <FloatingContact />
      </BrowserRouter>
    </AuthProvider>
  );
}
