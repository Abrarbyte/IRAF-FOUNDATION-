import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Headers/Header";
import Footer from "./components/Footer/Footer";
import ScrollToTop from "./components/ScrollToTop";
import HomePage from "./pages/HomePage";
import AboutUs from "./pages/AboutUs";
import IntroductionToIRAF from "./pages/IntroductionToIRAF";
import OurMission from "./pages/OurMission";
import OurVisionAndStory from "./pages/OurVisionAndStory";
import OurPeople from "./pages/OurPeople";
import OurStretegicValues from "./pages/OurStretegicValues";
import CertificatesLicense from "./pages/CertificatesLicense";
import Contact from "./pages/Contact";
import AreasOfImpact from "./pages/AreasOfImpact";
import Education from "./pages/Education";
import Health from "./pages/Health";
import Environment from "./pages/Environment";
import Development from "./pages/Development";
import OurProject from "./pages/OurProject";
import Media from "./pages/Media";
import Blog from "./pages/Blog";
import News from "./pages/News";
import Publications from "./pages/Publications";
import DONATE from "./pages/DONATE";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Admin from "./pages/Admin";
import NotFoundPage from "./pages/NotFoundPage";
import "./styles/pages.css";

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header user={user} onLogout={handleLogout} />
      <main className="main-layout">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/AboutUs" element={<AboutUs />} />
          <Route path="/IntroductionToIRAF" element={<IntroductionToIRAF />} />
          <Route path="/OurMission" element={<OurMission />} />
          <Route path="/OurVisionAndStory" element={<OurVisionAndStory />} />
          <Route path="/OurPeople" element={<OurPeople />} />
          <Route path="/OurStretegicValues" element={<OurStretegicValues />} />
          <Route path="/CertificatesLicense" element={<CertificatesLicense />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/AreasOfImpact" element={<AreasOfImpact />} />
          <Route path="/Education" element={<Education />} />
          <Route path="/Health" element={<Health />} />
          <Route path="/Environment" element={<Environment />} />
          <Route path="/Development" element={<Development />} />
          <Route path="/OurProject" element={<OurProject />} />
          <Route path="/Media" element={<Media />} />
          <Route path="/Blog" element={<Blog />} />
          <Route path="/News" element={<News />} />
          <Route path="/Publications" element={<Publications />} />
          <Route path="/DONATE" element={<DONATE />} />
          <Route path="/login" element={<Login user={user} onLogin={handleLogin} />} />
          <Route path="/signup" element={<SignUp user={user} onLogin={handleLogin} />} />
          <Route path="/Admin" element={<Admin />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;


