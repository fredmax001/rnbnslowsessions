import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Story from './pages/Story';
import Events from './pages/Events';
import Gallery from './pages/Gallery';
import Community from './pages/Community';
import Contact from './pages/Contact';
import About from './pages/About';
import { AuthProvider } from './admin/AuthContext';
import AdminLayout from './admin/components/AdminLayout';
import Login from './admin/pages/Login';
import Dashboard from './admin/pages/Dashboard';
import EventsManager from './admin/pages/EventsManager';
import GalleryManager from './admin/pages/GalleryManager';
import ContentEditor from './admin/pages/ContentEditor';
import UsersManager from './admin/pages/UsersManager';
import ReviewsManager from './admin/pages/ReviewsManager';

function PublicRoutes() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/story" element={<Story />} />
        <Route path="/events" element={<Events />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/community" element={<Community />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Layout>
  );
}

function AdminRoutes() {
  return (
    <AuthProvider>
      <AdminLayout>
        <Routes>
          <Route path="/admin" element={<Dashboard />} />
          <Route path="/admin/events" element={<EventsManager />} />
          <Route path="/admin/gallery" element={<GalleryManager />} />
          <Route path="/admin/content" element={<ContentEditor />} />
          <Route path="/admin/users" element={<UsersManager />} />
          <Route path="/admin/reviews" element={<ReviewsManager />} />
          <Route path="/admin/login" element={<Login />} />
        </Routes>
      </AdminLayout>
    </AuthProvider>
  );
}

function AppRouter() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  return isAdmin ? <AdminRoutes /> : <PublicRoutes />;
}

export default function App() {
  return (
    <HashRouter>
      <AppRouter />
    </HashRouter>
  );
}
