import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Services from "../pages/Services";
import Events from "../pages/Events";
import Ministries from "../pages/Ministries";
import Giving from "../pages/Giving";
import Sermons from "../pages/Sermons";
import Contact from "../pages/Contact";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/events" element={<Events />} />
      <Route path="/ministries" element={<Ministries />} />
      <Route path="/giving" element={<Giving />} />
      <Route path="/sermons" element={<Sermons />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}
