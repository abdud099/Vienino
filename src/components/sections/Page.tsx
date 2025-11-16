"use client";

import { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import DesignCards from "./DesignCards";
import Services from "./Services";
import CoreValues from "./CoreValues";
import Faq from "./Faq";
import Blog from "./Blog";
import { ClientLogos } from "./ClientLogos";
import Contact from "./Contact";
import Footer from "./Footer";
import Perfrom from "./Perfrom";
import MobileNav from "./MobileNav";

const Page = () => {
  const [nav, setNav] = useState(false);
  const openNav = () => setNav(true);
  const closeNav = () => setNav(false);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (nav) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [nav]);

  return (
    <div className="overflow-x-hidden">
      {/* Navbar Section */}
      <MobileNav nav={nav} closeNav={closeNav} />
      <Navbar openNav={openNav} />

      {/* Page Sections */}
      <Hero />
      <DesignCards />
      <Services />
      <CoreValues />
      <Perfrom />
      <Faq />
      <Blog />
      <ClientLogos />
      <Contact />
      <Footer />
    </div>
  );
};

export default Page;
