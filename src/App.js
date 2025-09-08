import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Homepage from "./pages/Homepage";
import Aboutpage from "./pages/Aboutpage";
import Resumepage from "./pages/Resumepage";
import Servicepage from "./pages/Servicepage";
import Portfoliopage from "./pages/Portfoliopage";
import Contactpage from "./pages/Contactpage";
import Loader from "./components/Loader";

// A wrapper that handles loader on route change
function AppRoutes() {
  const location = useLocation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true); // show loader when route changes
    const timer = setTimeout(() => setLoading(false), 1200); // hide after 1.2s
    return () => clearTimeout(timer);
  }, [location]);

  if (loading) {
    return <Loader />;
  }

  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/about" element={<Aboutpage />} />
      <Route path="/resume" element={<Resumepage />} />
      <Route path="/services" element={<Servicepage />} />
      <Route path="/portfolio" element={<Portfoliopage />} />
      <Route path="/contact" element={<Contactpage />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
