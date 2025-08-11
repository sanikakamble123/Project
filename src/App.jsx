import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import Footer from "./Footer";
import About from "./About";
import Hero from "./Hero";
import Destination from "./Destination";
import Packages from "./Packages";
import Contact from "./Contact";
import Plan from "./Plan";
import Book from "./Book";
import Ab from "./Ab";
import PackagesSection from "./PackagesSection";



function App() {
  return (
      <BrowserRouter>
        <Navbar />
        <HeroSection/>
        <Routes>
          <Route path="/About" element={<About />} />
          <Route path="/Packages" element={<Packages />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Plan" element={<Plan />} />
          <Route path="/Book" element={<Book />} /> 
          <Route path="/Ab" element={<Ab />} /> 
        </Routes>
      <PackagesSection/>
        <Hero/>
        <Destination/>
       <Footer />
      </BrowserRouter>
   
  );
}

export default App;
