"use client";

import { useState } from "react";
import Features from "./Features";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const tabs = ["Overview", "License", "Support", "FAQ"];

const faqs = [
  {
    question: "Is there a template demo available?",
    answer:
      "Yes, a live demo is available so you can explore all layouts, features, and interactions before purchase.",
  },
  {
    question: "Can templates be used in existing projects?",
    answer:
      "Templates can only be used as new projects, not directly imported into existing ones. However, you can manually copy elements.",
  },
  {
    question: "Can templates be exported?",
    answer:
      "Yes, you can export the code from your template project if your Webflow plan includes code export.",
  },
  {
    question: "How to purchase a template from a legacy team account?",
    answer:
      "Log in with the legacy team account, visit the template marketplace, and complete the purchase using that account’s credentials.",
  },
  {
    question: "How to remove the CMS functionality from a template?",
    answer:
      "Simply delete all CMS collections and bindings from the designer, then republish the project.",
  },
  {
    question: "How to remove the Ecommerce functionality from a template?",
    answer:
      "Go to your Ecommerce settings and delete all related product, cart, and checkout pages before republishing.",
  },
  {
    question: "How to remove the Memberships functionality from a template?",
    answer:
      "In your project settings, disable the Memberships feature and remove any related login/signup elements.",
  },
];

export default function VieninoPage() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-white text-gray-800 flex flex-col">
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12 flex-grow">
        {/* Left Section */}
        <div className="lg:col-span-2">
          <h1 className="mb-6 font-medium leading-relaxed text-gray-900">
            Vienino is a clean, fast Webflow portfolio & agency template with
            modular sections, flexible CMS, dark/light modes, blog & case
            layouts, SEO-friendly structure and conversion-focused pages—launch
            fast, scale confidently.
          </h1>

          {/* Sticky Tabs */}
          <div className="border-b sticky top-0 bg-white z-20">
            <div className="max-w-7xl mx-auto px-6 flex gap-8 py-3 text-sm font-semibold">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-2 border-b-2 transition-colors ${
                    activeTab === tab
                      ? "border-black text-black"
                      : "border-transparent text-gray-500 hover:text-black"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="max-w-none leading-relaxed mt-6 space-y-4 text-sm text-gray-700">
            {activeTab === "Overview" && (
              <>
                <p>
                  Vienino is a premium Webflow portfolio & agency template
                  engineered to help creative, digital, and boutique consulting
                  teams launch a credible, conversion-ready web presence in
                  days—not weeks. Its minimalist, typography-first design puts
                  work and narrative front-and-center while a lean, semantic
                  structure supports fast load times and strong technical SEO.
                </p>

                <p>
                  Built with a component-driven approach, Vienino ships reusable
                  sections (hero variants, service grids, results stats, process
                  timelines, testimonial sliders, pricing, FAQ, newsletter, CTA
                  bands) so you can remix pages without touching custom code. A
                  flexible CMS powers blog posts, case studies, team members,
                  testimonials, categories, and reusable tag taxonomies—making
                  content expansion and ongoing publishing simple.
                </p>

                <p>
                  Conversion acceleration is baked in: clear CTAs, trust / proof
                  blocks, scannable layouts, and optional lead magnets help turn
                  visitors into qualified inquiries. Dual dark & light modes,
                  responsive breakpoints rigorously tuned for mobile
                  performance, and accessible color contrast ensure a polished
                  experience across devices.
                </p>

                <p>
                  For brand differentiation, Vienino includes narrative emphasis
                  zones (problem → approach → impact storytelling), metrics
                  highlights, and modular visual frames to showcase screenshots
                  or video without heavy page weight. Animation is subtle and
                  purposeful—micro-interactions that add polish without
                  distracting from copy or performance.
                </p>

                <h3 className="font-semibold mt-6">Additional advantages:</h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>
                    Scalable architecture: Logical class naming + global style
                    tokens for swift restyling.
                  </li>
                  <li>
                    Fast iteration: Swap sections or duplicate layout patterns
                    to test messaging.
                  </li>
                  <li>
                    SEO foundations: Clean heading hierarchy, meta structure,
                    schema-friendly markup potential.
                  </li>
                  <li>
                    Maintenance friendly: No bloated dependencies; easy handoff
                    to clients or internal teams.
                  </li>
                </ul>

                <p>
                  Use Vienino to sharpen positioning, publish insight quickly,
                  and convert more prospects—while keeping future redesigns and
                  feature additions effortless.
                </p>
              </>
            )}

            {activeTab === "License" && (
              <div className="space-y-4">
                <h3 className="text-base md:text-lg font-semibold text-gray-900">
                  Single Use License
                </h3>
                <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                  Can only be used by you or one client for one end product. You
                  cannot resell or redistribute this template in its original or
                  modified state.
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-1 text-sm md:text-base font-medium text-black hover:underline"
                >
                  View license information
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            )}

            {activeTab === "Support" && (
              <div className="flex flex-col sm:flex-row gap-6">
                {/* Logo */}
                <div className="flex-shrink-0">
                  <Image
                    src="/images/logo/logo.png"
                    alt="Trinker Media Logo"
                    width={80}
                    height={80}
                    className="object-contain"
                  />
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-base md:text-lg font-semibold text-gray-900">
                    Trinker Media supports this template
                  </h3>

                  <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                    Questions about this template? Just reach out to the
                    template designer and they’ll get back to you within 2
                    business days.
                  </p>

                  <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                    For advanced design guidance, please share your questions in
                    the Webflow Forum or reach out to a Webflow Partner.
                  </p>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-blue-600 text-white rounded-md px-4 py-2.5 text-sm font-medium hover:bg-blue-700 transition-colors duration-200"
                  >
                    Contact Trinker Media
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            )}

            {activeTab === "FAQ" && (
              <ul className="divide-y divide-gray-200">
                {faqs.map((faq, i) => (
                  <li key={i} className="py-3">
                    <button
                      onClick={() => setOpenIndex(openIndex === i ? null : i)}
                      className="flex w-full justify-between items-center text-left group"
                    >
                      <span className="text-sm md:text-base font-medium text-gray-800 group-hover:text-gray-900">
                        {faq.question}
                      </span>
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
                          className="mt-2 text-gray-600 text-sm pl-1 leading-relaxed overflow-hidden"
                        >
                          {faq.answer}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <Features />
      </div>
    </div>
  );
}
