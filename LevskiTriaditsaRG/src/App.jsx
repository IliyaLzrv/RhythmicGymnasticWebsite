// Updated: force reload
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { DataProvider } from './contexts/DataContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import Schedule from './pages/Schedule'
import Coaches from './pages/Coaches'
import Pricing from './pages/Pricing'
import Registration from './pages/Registration'
import Gallery from './pages/Gallery'
import News from './pages/News'
import Contact from './pages/Contact'
import RegistrationSuccess from './pages/RegistrationSuccess'

// Admin pages
import AdminLogin from './pages/admin/AdminLogin'
import AdminLayout from './pages/admin/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminNews from './pages/admin/AdminNews'
import AdminGallery from './pages/admin/AdminGallery'
import AdminCoaches from './pages/admin/AdminCoaches'
import AdminGroups from './pages/admin/AdminGroups'
import AdminRegistrations from './pages/admin/AdminRegistrations'
import AdminSettings from './pages/admin/AdminSettings'

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="schedule" element={<Schedule />} />
              <Route path="coaches" element={<Coaches />} />
              <Route path="pricing" element={<Pricing />} />
              <Route path="registration" element={<Registration />} />
              <Route path="registration/success" element={<RegistrationSuccess />} />
              <Route path="gallery" element={<Gallery />} />
              <Route path="news" element={<News />} />
              <Route path="contact" element={<Contact />} />
            </Route>

            {/* Admin routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="news" element={<AdminNews />} />
              <Route path="gallery" element={<AdminGallery />} />
              <Route path="coaches" element={<AdminCoaches />} />
              <Route path="groups" element={<AdminGroups />} />
              <Route path="registrations" element={<AdminRegistrations />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>
          </Routes>
        </Router>
      </DataProvider>
    </AuthProvider>
  )
}

export default App
