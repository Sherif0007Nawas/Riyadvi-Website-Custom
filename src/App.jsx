import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Portfolio from "./pages/Portfolio";
import Blog from "./pages/Blog";
import Careers from "./pages/Careers";

import ServiceLoader from "./pages/services/ServiceLoader";
import WebDevelopment from "./pages/services/WebDevelopment";
import AppDevelopment from "./pages/services/AppDevelopment";
import StickyWidgets from "./components/StickyWidgets";
import { Link } from "react-scroll";
import ARVR from "./pages/services/ARVR";
import ThreeModeling from "./pages/services/ThreeDModeling";
import DigitalMarketing from "./pages/services/DigitalMarketing";
import UIUXDesign from "./pages/services/UIUXDesign";


function App() {
  return (
   
    <Router>
      
      <Routes>
       
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/careers" element={<Careers />} />
  
           <Route path="/services/:id" element={<ServiceLoader />} />
       
     {/* ✅ Service detail pages */}
  <Route path="/services/webdevelopment" element={<WebDevelopment />} />
  <Route path="/services/appdevelopment" element={<AppDevelopment />} />
  <Route path="/services/arvr" element={<ARVR />} />
  <Route path="/services/digitalmarketing" element={<DigitalMarketing />} />
  <Route path="/services/threemodeling" element={<ThreeModeling />} />
  <Route path="/services/uiuxdesign" element={<UIUXDesign />} />
     
      </Routes>
        <StickyWidgets />
    </Router>
  );
}

export default App;
