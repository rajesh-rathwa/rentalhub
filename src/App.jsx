import "./styles.css";
import Footer from "./Components/Footer.jsx";
import Hero from "./Components/Hero.jsx";
import Navbar from "./Components/Navbar.jsx";
import AboutPage from "./Pages/AboutPage.jsx";
import ContactPage from "./Pages/ContactPage.jsx";
import FaqPage from "./Pages/FaqPage.jsx";
import FleetPage from "./Pages/FleetPage.jsx";
import HomePage from "./Pages/HomePage.jsx";
import PricingPage from "./Pages/PricingPage.jsx";
import PrivacyPage from "./Pages/PrivacyPage.jsx";
import TeamPage from "./Pages/TeamPage.jsx";
import TermsPage from "./Pages/TermsPage.jsx";
import { ToastContainer } from 'react-toastify';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  BrowserRouter,
} from "react-router-dom";

function App() {
  return (
    <div className="min-h-screen">
      <BrowserRouter>
        <Navbar />
        <main> 
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/fleet" element={<FleetPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
          </Routes>
        </main>
        <Footer />
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          pauseOnHover
          theme="colored"
        />
      </BrowserRouter>
    </div>
  );
}

export default App;
