import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/nav.jsx";
import HomePage from "./components/home.jsx";
import FeaturePage from "./components/feature.jsx";
import Footer from "./components/footer.jsx";
import PricingPage from "./components/pricing.jsx";
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/feature" element={<FeaturePage />} />
        <Route path="/pricing" element={<PricingPage />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;