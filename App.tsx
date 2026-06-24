import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './pages/Dashboard';
import BusRoutes from './pages/BusRoutes';
import BusSchedules from './pages/BusSchedules';
import BookingForm from './pages/BookingForm';
import BookingConfirmation from './pages/BookingConfirmation';
import MyBookings from './pages/MyBookings';
import Login from './pages/Login';
import AdminLogin from './pages/AdminLogin';
import DriverLogin from './pages/DriverLogin';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import DriverDashboard from './pages/DriverDashboard';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes - Login is the default */}
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/driver-login" element={<DriverLogin />} />
          
          {/* Driver Dashboard - Separate from app layout */}
          <Route 
            path="/driver-dashboard" 
            element={
              <ProtectedRoute requireDriver={true}>
                <DriverDashboard />
              </ProtectedRoute>
            } 
          />
          
          {/* All Other Routes Require Authentication */}
          <Route path="/app" element={<Layout />}>
            <Route 
              index 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="bus-routes" 
              element={
                <ProtectedRoute>
                  <BusRoutes />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="schedules/:routeId" 
              element={
                <ProtectedRoute>
                  <BusSchedules />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="booking/:scheduleId" 
              element={
                <ProtectedRoute>
                  <BookingForm />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="booking-confirmation/:bookingId" 
              element={
                <ProtectedRoute>
                  <BookingConfirmation />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="my-bookings" 
              element={
                <ProtectedRoute>
                  <MyBookings />
                </ProtectedRoute>
              } 
            />
            
            {/* Admin Only Routes */}
            <Route 
              path="admin" 
              element={
                <ProtectedRoute requireAdmin={true}>
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
