"use client";

import { Button } from "@/components/ui/button";
import { BarChart3, Users2, Workflow, Target } from "lucide-react";
import { motion } from "framer-motion";

const values = [
  {
    icon: <Target className="w-8 h-8 text-[#1b4e50]" />,
    title: "Strategy-first mindset",
    desc: "Every project begins with a clear understanding of business goals, audiences, and context. We don’t design for aesthetics alone.",
  },
  {
    icon: <Users2 className="w-8 h-8 text-[#1b4e50]" />,
    title: "User-centered thinking",
    desc: "Great design solves problems. That’s why we focus on the people who use your product or service – ensuring every interaction is intuitive.",
  },
  {
    icon: <Workflow className="w-8 h-8 text-[#1b4e50]" />,
    title: "Collaborative process",
    desc: "We believe the best work happens when ideas flow openly. From discovery to delivery, we collaborate closely with your team.",
  },
  {
    icon: <BarChart3 className="w-8 h-8 text-[#1b4e50]" />,
    title: "Sustainable execution",
    desc: "Our work is built to last – both technically and strategically. We focus on clean, scalable solutions that grow with your business.",
  },
];

export default function CoreValues() {
  return (
    <section className="bg-[#1c4b41] text-white py-20 px-6 md:px-16" id="about">
      <div className="max-w-7xl mx-auto">
        <span className="inline-block text-sm bg-white/20 px-3 py-1 rounded-full mb-4">
          Core values in action
        </span>

        <h2 className="text-4xl md:text-5xl mb-6 font-semibold leading-tight">
          The guiding principles behind <br className="hidden md:block" />
          everything we build.
        </h2>

        <p className="text-gray-200 max-w-3xl mb-12 leading-relaxed text-lg">
          Our approach is guided by a set of core principles that shape how we
          think, collaborate, and deliver. They ensure every project is
          strategic, user-focused, and built for long-term impact – no matter
          the scale or scope.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-left">
          {values.map((val, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="mb-6 flex items-center justify-center w-12 h-12 rounded-xl bg-white shadow-md hover:scale-105 transition-transform duration-300">
                {val.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-3">{val.title}</h3>
              <p className="text-base leading-relaxed">{val.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-row items-center gap-4 mt-16">
          <Button className="bg-[#D5FF4F] text-[#1b4e50] font-semibold px-6 py-6 rounded-full hover:bg-[#c4f043] transition cursor-pointer shadow-md">
            Get your Free Quote
          </Button>
          <Button
            variant="outline"
            className="bg-white/10 hover:bg-white/20 text-white font-medium px-6 py-6 rounded-full border-none cursor-pointer shadow-md"
          >
            Our Services
          </Button>
        </div>
      </div>
    </section>
  );
}
