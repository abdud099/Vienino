"use client";

import { motion } from "framer-motion";
import { Archive, ChevronRight } from "lucide-react";
import Page from "./sections/Page";

const buttons = [
  {
    label: "Preview in browser",
    href: "#",
    className: "border border-gray-300 hover:bg-gray-50",
  },
  {
    label: "Preview in Webflow",
    href: "#",
    className: "border border-gray-300 text-gray-700 hover:bg-gray-50",
  },
  {
    label: "Buy – $59 USD",
    href: "#",
    className: "bg-blue-600 text-white hover:bg-blue-700",
  },
];

export default function Hero() {
  return (
    <section className="relative bg-white py-20 border-b border-gray-200">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumbs (hidden on mobile) */}
        <nav className="hidden md:flex items-center text-sm text-blue-600 mb-6 tracking-wide">
          <Archive className="w-5 h-5" />
          <ChevronRight className="w-4 h-4 mx-1 text-gray-400" />
          <span>Templates</span>
          <ChevronRight className="w-4 h-4 mx-1 text-gray-400" />
          <span>Portfolio & Agency</span>
          <span className="mx-1 text-gray-400">,</span>
          <span>Blog & Editorial</span>
        </nav>

        {/* Title Section */}
        <div className="px-6 md:px-0 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-8">
          {/* Left — Title & Creator */}
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-base md:text-2xl font-semibold text-gray-800 mb-1"
            >
              Vienino — Portfolio & Agency Website Template
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-gray-600"
            >
              —{" "}
              <span className="text-gray-700 font-semibold text-sm tracking-wide">
                Trinker Media
              </span>
            </motion.p>
          </div>

          {/* Right — Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-wrap items-center justify-start md:justify-end gap-3 sm:gap-4"
          >
            {/* Desktop Buttons */}
            <div className="hidden sm:flex items-center gap-3 sm:gap-4">
              {buttons.slice(0, 2).map((btn, i) => (
                <a
                  key={i}
                  href={btn.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 text-center shadow-md hover:shadow-lg ${btn.className}`}
                >
                  {btn.label}
                </a>
              ))}
            </div>

            {/* Mobile Dropdown */}
            <div className="flex sm:hidden w-full items-center gap-3 mt-2">
              <motion.select
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2.5 text-sm font-semibold text-gray-700 bg-white shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                onChange={(e) => {
                  const selected = e.target.value;
                  if (selected) window.open(selected, "_blank");
                }}
              >
                <option value="">Select Preview</option>
                <option value="#">Preview in browser</option>
                <option value="#">Preview in Webflow</option>
              </motion.select>

              <motion.a
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                href="#"
                className="px-4 py-2.5 rounded-lg text-sm font-semibold text-center shadow-md hover:shadow-lg bg-blue-600 text-white hover:bg-blue-700"
              >
                Buy – $59 USD
              </motion.a>
            </div>

            {/* Desktop Buy Button */}
            <a
              href="#"
              className="hidden sm:inline-block px-4 py-2.5 rounded-lg text-sm font-semibold text-center shadow-md hover:shadow-lg bg-blue-600 text-white hover:bg-blue-700"
            >
              Buy – $59 USD
            </a>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20">
        <div className="rounded-2xl border border-gray-200 shadow-sm max-h-[700px] overflow-y-auto overflow-x-hidden scroll-smooth">
          <Page />
        </div>
      </div>
    </section>
  );
}
