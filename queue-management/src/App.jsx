import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Landing from "./pages/Landing";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Help from "./pages/Help";
import Token from "./pages/Token";
import WaitingTime from "./pages/WaitingTime";
import LiveQueue from "./pages/LiveQueue";
import QRCodePage from "./pages/QRCodePage";
import TokenHistory from "./pages/TokenHistory";
import TrackToken from "./pages/TrackToken";
import AdminQueue from "./pages/AdminQueue";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";
import UserDashboard from "./pages/UserDashboard";
import GenerateToken from "./pages/GenerateToken";
import Entry from "./pages/entrypage";
import AdminRegister from "./pages/adlogin";

/* =========================
   Protected Route - User
========================= */
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
};

/* =========================
   Protected Route - Admin
========================= */
const AdminProtectedRoute = ({ children }) => {
  const adminToken = localStorage.getItem("adminToken");
  return adminToken ? children : <Navigate to="/admin-login" />;
};

/* =========================
   Layout Wrapper (Hide Navbar on Auth Pages)
========================= */
const Layout = ({ children }) => {
  const location = useLocation();

  const hideNavbarRoutes = ["/login", "/register", "/admin-login"];

  return (
    <>
      {!hideNavbarRoutes.includes(location.pathname) && <Navbar />}
      {children}
    </>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>

          {/* Public Routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          
          <Route path="/help" element={<Help />} />

          {/* User Protected Routes */}
          <Route
            path="/user-dashboard"
            element={
              <ProtectedRoute>
                <UserDashboard />
              </ProtectedRoute>
            }
          />

           <Route
            path="/tokens"
            element={
              <ProtectedRoute>
                <GenerateToken/>
              </ProtectedRoute>
            }
          />

          <Route
            path="/token"
            element={
              <ProtectedRoute>
                <Token />
              </ProtectedRoute>
            }
          />

          <Route
            path="/waiting"
            element={
              <ProtectedRoute>
                <WaitingTime />
              </ProtectedRoute>
            }
          />

          <Route
            path="/live"
            element={
              <ProtectedRoute>
                <LiveQueue />
              </ProtectedRoute>
            }
          />

          <Route
            path="/qr"
            element={
              <ProtectedRoute>
                <QRCodePage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/history"
            element={
              <ProtectedRoute>
                <TokenHistory />
              </ProtectedRoute>
            }
          />

          <Route
            path="/track"
            element={
              <ProtectedRoute>
                <TrackToken />
              </ProtectedRoute>
            }
          />

          {/* Admin Protected Routes */}
          <Route
            path="/admin-queue"
            element={
              <AdminProtectedRoute>
                <AdminQueue />
              </AdminProtectedRoute>
            }
          />

          <Route
            path="/admin-dashboard"
            element={
              <AdminProtectedRoute>
                <AdminDashboard />
              </AdminProtectedRoute>
            }
          />
          <Route path="/entry" element={<Entry />} />
          <Route path="/admin-register" element={<AdminRegister/>} />

        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;