import Link from "next/link";
import React from "react";
import { Facebook, Instagram, Linkedin, Loader, Twitter } from "lucide-react";

const Footer: React.FC = () => {
  const handleSubscription = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Subscription form submitted!");
  };

  return (
    <footer className="bg-[#1c4b41] text-gray-100 px-5 pt-10 pb-10 font-sans w-full min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* 1. TOP: Newsletter */}
        <div className="flex flex-wrap lg:flex-nowrap justify-between items-end pb-10 border-b border-gray-700/50 mb-8">
          <div className="w-full lg:w-1/2 mb-8 lg:mb-0 max-w-lg">
            <h2 className="text-xl font-medium mb-3">
              Stay in the loop with insights and updates
            </h2>
            <p className="text-sm text-white leading-relaxed">
              Get occasional insights, updates, and inspiration on branding,
              design, and Webflow — straight to your inbox. No spam. Just
              thoughtful content.
            </p>
          </div>

          <div className="w-full lg:w-2/5 flex flex-col items-end">
            <form
              className="flex w-full max-w-md"
              onSubmit={handleSubscription}
            >
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="flex-grow p-3 border-none rounded-l-md text-base bg-white/15 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#86c558]"
              />
              <button
                type="submit"
                className="px-6 py-3 font-bold rounded-r-md transition-colors duration-200 cursor-pointer"
                style={{ backgroundColor: "#86c558", color: "#1c4b41" }}
              >
                Subscribe
              </button>
            </form>
            <div className="text-xs text-gray-300 mt-2 text-right">
              By subscribing you agree with our{" "}
              <Link
                href="/privacy-policy"
                className="text-lime-300 hover:text-lime-400"
              >
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>

        <div className="my-10 border-t border-white/30" />

        {/* 2. MIDDLE: Links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12">
          {/* LEFT SIDE — Address & Contact */}
          <div className="col-span-1 pr-4 text-sm">
            <h3 className="mb-2 font-semibold">Address:</h3>
            <p className="text-white">Level 1, 12 Sample St,</p>
            <p className="text-white">Sydney</p>
            <p className="text-white">NSW 2000</p>

            <h3 className="mb-2 font-semibold mt-4">Contact:</h3>
            <Link
              href="tel:+4367761981567"
              className="block text-white underline hover:text-lime-300 mb-1"
            >
              +43 677.6198.1567
            </Link>
            <Link
              href="mailto:support@vienino.com"
              className="block text-white underline hover:text-lime-300 mb-1"
            >
              support@vienino.com
            </Link>
          </div>

          {/* RIGHT SIDE — 3 Columns */}
          <div className="col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-10 text-sm">
            {/* Company */}
            <div>
              <h3 className="mb-4 font-semibold text-base">Company</h3>
              <Link
                href="#"
                className="block text-white hover:text-lime-300 mb-2"
              >
                Visit trinker media
              </Link>
              <Link
                href="#"
                className="block text-white hover:text-lime-300 mb-2"
              >
                See all Templates
              </Link>
              <Link
                href="#"
                className="block text-white hover:text-lime-300 mb-2"
              >
                Buy Template
              </Link>
            </div>
            {/* Sitemap */}
            <div>
              <h3 className="mb-4 font-semibold text-base">Sitemap</h3>
              <Link
                href="/"
                className="block text-white hover:text-lime-300 mb-2"
              >
                Home
              </Link>
              <Link
                href="/service"
                className="block text-white hover:text-lime-300 mb-2"
              >
                Service
              </Link>
              <Link
                href="/blog"
                className="block text-white hover:text-lime-300 mb-2"
              >
                Blog
              </Link>
              <Link
                href="/contact"
                className="block text-white hover:text-lime-300 mb-2"
              >
                Contact
              </Link>
            </div>

            {/* Social */}
            <div>
              <h3 className="mb-4 font-semibold text-base ">Follow us</h3>
              <Link
                href="#"
                className="flex items-center text-white hover:text-lime-300 mb-2"
              >
                <Facebook className="w-5 h-5 mr-2" /> Facebook
              </Link>
              <Link
                href="#"
                className="flex items-center text-white hover:text-lime-300 mb-2"
              >
                <Instagram className="w-5 h-5 mr-2" /> Instagram
              </Link>
              <Link
                href="#"
                className="flex items-center text-white hover:text-lime-300 mb-2"
              >
                <Twitter className="w-5 h-5 mr-2" /> X
              </Link>
              <Link
                href="#"
                className="flex items-center text-white hover:text-lime-300 mb-2"
              >
                <Linkedin className="w-5 h-5 mr-2" /> LinkedIn
              </Link>
            </div>
          </div>
        </div>

        {/* 3. BOTTOM: Copyright */}
        <div className="my-5 border-t border-white/30" />
        <div className="flex justify-between items-center py-5 border-t border-gray-700/20 text-sm">
          {/* Left: Logo with Loader */}
          <div className="flex items-center font-bold text-xl">
            <div className="w-10 h-10 bg-[#bada64] text-white rounded-lg flex items-center justify-center mr-2">
              <Loader className="w-6 h-6 text-white " />
            </div>
            Vienino
          </div>

          {/* Right: Copyright */}
          <div className="text-white text-sm">
            © 2025 Vienino. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
