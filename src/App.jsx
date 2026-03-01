import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './components/pages/Home';
import Footer from './components/Footer';
import Header from './components/Header';
import Services from './components/pages/Services';
import Portfolio from './components/pages/Portfolio';
import Company from './components/pages/Company';
import FAQ from './components/pages/FAQ';
import Contact from './components/Contact';
import PlansPage from "./components/pages/PlansPage";
import Appointment from './components/FAQ/Appointment';
import AppointmentBook from './components/FAQ/AppointmentBook';
import Signup from "./components/pages/Signup";
import Login from "./components/pages/Login";
import { useEffect } from 'react';

// Wrapper component to use hooks outside of Router
const LayoutWrapper = () => {
  const location = useLocation();

  // ❌ hide header & footer on these pages
  const hideLayout =
    location.pathname === "/login" ||
    location.pathname === "/signup" ||
    location.pathname === "/AppointmentBook";

  return (
    <>
      {/* Header */}
      {!hideLayout && <Header />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/service" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/company" element={<Company />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/plans" element={<PlansPage />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/AppointmentBook" element={<AppointmentBook />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>

      {/* Footer */}
      {!hideLayout && <Footer />}
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <LayoutWrapper />
    </BrowserRouter>
  );
};

export default App;
