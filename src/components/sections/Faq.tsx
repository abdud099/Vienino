"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    question: "Do you offer ongoing support after launch?",
    answer:
      "Yes. We offer ongoing maintenance, updates, and performance monitoring to ensure your website continues to perform perfectly after launch.",
  },
  {
    question: "What does it cost to work with you?",
    answer:
      "Our pricing depends on your project’s scope, goals, and complexity. Once we understand your needs, we’ll provide a clear and transparent quote.",
  },
  {
    question: "Can I update the website myself later?",
    answer:
      "Absolutely! We build everything with scalability and user-friendliness in mind. You’ll have full control and guidance to make updates easily.",
  },
  {
    question: "Do you only build in Webflow?",
    answer:
      "We specialize in multiple platforms including Webflow, Next.js, and custom solutions — depending on what’s best for your project.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Most projects take between 4–8 weeks, depending on complexity and feedback cycles. We’ll provide a detailed timeline before starting.",
  },
  {
    question: "What services do you offer?",
    answer:
      "We offer full-stack web design and development, branding, and UX strategy — everything needed to create impactful digital experiences.",
  },
];

export default function Faq() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* LEFT SIDE */}
        <div className="flex flex-col ">
          <span className="inline-block bg-gray-100 text-gray-800 text-sm px-4 py-1 rounded-full w-fit mb-5">
            FAQ
          </span>

          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 leading-tight mb-6">
            Answers to your most <br /> common questions.
          </h2>

          <p className="text-gray-500 text-lg mb-10 leading-relaxed">
            Whether you&apos;re just exploring or ready to start, here are some
            quick answers to the things we get asked the most. Still unsure?
            We&apos;re happy to talk.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button className="bg-[#bada64] text-[#1b4e50] font-semibold px-6 py-6 rounded-full hover:bg-[#a8cc56] transition cursor-pointer shadow-md">
              Contact us
            </Button>
            <Button
              variant="outline"
              className="bg-gray-100 text-gray-800 font-medium px-6 py-6 rounded-full border-none hover:bg-gray-200 transition cursor-pointer shadow-md"
            >
              More Templates
            </Button>
          </div>
        </div>

        {/* RIGHT SIDE (FAQ ACCORDION) */}
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-gray-200 rounded-2xl overflow-hidden bg-gray-50 hover:bg-gray-100 transition"
            >
              <button
                onClick={() => setActive(active === i ? null : i)}
                className="w-full flex justify-between items-center px-6 py-5 text-left"
              >
                <span className="text-lg font-medium text-gray-900">
                  {faq.question}
                </span>
                {active === i ? (
                  <Minus className="w-5 h-5 text-gray-600 cursor-pointer" />
                ) : (
                  <Plus className="w-5 h-5 text-gray-600 cursor-pointer" />
                )}
              </button>

              <AnimatePresence>
                {active === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-gray-600 leading-relaxed text-base">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
