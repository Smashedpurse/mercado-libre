import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CountrySelector from "./pages/CountrySelector/CountrySelector";
import Home from "./pages/Home/Home";
import Results from "./pages/Results/Results";

function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<CountrySelector />} />
        <Route path="/home" element={<Home />} />
        <Route path="/results" element={<Results />} />
      </Routes>
    </Router>
  );
}

export default AppRoutes;
