import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import Home from "./pages/Home";
import Community from "./pages/Community";
import Startup from "./pages/Startup";
import Portfolio from "./pages/Portfolio";
import Login from "./pages/Login";
import MenteeDashboard from "./pages/MenteeDashboard";
import FounderProfile from "./pages/FounderProfile";
import FounderDashboard from "./pages/FounderDashboard";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/home" element={<Landing />} />
         <Route path="/login" element={<Login />} />
        <Route path="/community" element={<Community />} />
        <Route path="/startup" element={<Startup />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/mentee" element={<MenteeDashboard />} />
        <Route path="/founder/:id" element={<FounderProfile />} />
        <Route path="/founder-dashboard" element={<FounderDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
