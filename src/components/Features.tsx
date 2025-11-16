"use client";

import { useState } from "react";
import { Check, Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const features = [
  {
    title: "Retina ready",
    description:
      "All graphics are optimized for devices with high DPI screens.",
  },
  {
    title: "Web fonts",
    description: "Uses fonts from Google's Web Font collection.",
  },
  {
    title: "CSS Grid",
    description:
      "Reposition and resize items anywhere within the grid to produce powerful, responsive layouts — faster and without code.",
  },
  {
    title: "Forms",
    description:
      "Build your lead lists and subscriber base with beautiful forms.",
  },
  {
    title: "Interactions",
    description:
      "Comes with animations and interactions for additional polish and usability.",
  },
  {
    title: "Media lightbox",
    description: "Showcase high-res photos and videos on a black backdrop.",
  },
  {
    title: "Responsive navigation",
    description:
      "Site navigation automatically collapses into a mobile-friendly menu on smaller devices.",
  },
  {
    title: "Responsive design",
    description: "Displays perfectly on desktops, tablets, and phones.",
  },
  {
    title: "Content management system",
    description:
      "Customize the built-in database for your project or just add new content.",
  },
];

export default function Features() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <aside className="px-0 md:px-10 space-y-8 lg:sticky lg:top-24 h-fit">
      {/* Subcategories */}
      <div>
        <h3 className="text-sm md:text-base font-bold mb-2 text-gray-900">
          Subcategories
        </h3>
        <ul className="flex flex-wrap gap-2">
          {["Design Portfolio", "Art & Design Blog"].map((cat) => (
            <li key={cat}>
              <button className="text-black px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-sm rounded-md transition">
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Styles */}
      <div>
        <h3 className="text-sm md:text-base font-bold mb-3 text-gray-900">
          Styles
        </h3>
        <ul className="flex flex-wrap gap-2">
          {["Bold", "Modern"].map((style) => (
            <li key={style}>
              <button className="text-black px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-sm rounded-md transition">
                {style}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Features Accordion */}
      <div>
        <h3 className="text-sm md:text-base font-bold mb-3 text-gray-900">
          Features
        </h3>

        <ul className="divide-y divide-gray-200 text-sm text-black">
          {features.map((feature, i) => (
            <li key={i} className="py-2">
              <button
                className="flex w-full justify-between items-center text-left py-2 hover:text-gray-900 transition-colors"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-blue-600" />
                  {feature.title}
                </div>
                {openIndex === i ? (
                  <Minus className="w-4 h-4 text-gray-500" />
                ) : (
                  <Plus className="w-4 h-4 text-gray-500" />
                )}
              </button>

              <AnimatePresence>
                {openIndex === i && (
                  <motion.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="pl-6 mt-2 text-gray-600 text-sm overflow-hidden"
                  >
                    {feature.description}
                  </motion.p>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
