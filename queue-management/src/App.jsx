import { BrowserRouter, Routes, Route } from "react-router-dom";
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

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      
      <div >
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path="/help" element={<Help/>} />
          <Route path="/token" element={<Token/>}/>
          <Route path="/waiting" element={<WaitingTime/>}/>
          <Route path="/live" element={<LiveQueue/>}/>
          <Route path="/qr" element={<QRCodePage/>}/>
          <Route path="/history" element={<TokenHistory/>}/>
          <Route path="/track" element={<TrackToken />} />
          <Route path="/admin-queue" element={<AdminQueue/>}/>
          <Route path="/admin-dashboard" element={<AdminDashboard/>}/>
          <Route path="/admin-login" element={<AdminLogin/>}/>
        </Routes>
      </div>

    </BrowserRouter>
  );
}

export default App;