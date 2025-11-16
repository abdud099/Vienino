"use client";

import { motion } from "framer-motion";
import { Zap, LoaderPinwheel, Handshake, Combine } from "lucide-react";
import Image from "next/image";

const services = [
  {
    tag: "Digital experiences",
    title: "Custom websites built for clarity, speed, and long-term growth",
    description:
      "We create scalable, high-performance websites tailored to your brand — combining modern aesthetics with clean code and responsive behavior that works across every device.",
    features: [
      {
        icon: <Zap className="w-8 h-8 text-[#1c4b41] mt-1" />,
        title: "Responsive & fast-loading",
        desc: "From mobile to desktop – seamless performance, optimized for speed and user engagement.",
      },
      {
        icon: <LoaderPinwheel className="w-8 h-8 text-[#1c4b41] mt-1" />,
        title: "Flexible CMS setup",
        desc: "Easy-to-manage content without compromising structure or design integrity.",
      },
    ],
    image: "/images/card/Crafting.png",
    reverse: false,
  },
  {
    tag: "Brand clarity",
    title: "Memorable brands built to connect and leave impressions",
    description:
      "We help define your voice, refine your visual identity, and craft a consistent brand presence across all digital and print touchpoints — built to grow with you.",
    features: [
      {
        icon: <Combine className="w-8 h-8 text-[#1c4b41] mt-1" />,
        title: "Strategic brand foundations",
        desc: "Clear positioning, values, and tone that align with your audience and goals.",
      },
      {
        icon: <Handshake className="w-8 h-8 text-[#1c4b41] mt-1" />,
        title: "Distinct visual language",
        desc: "From logo and typography to colors and imagery — a cohesive identity that stands out.",
      },
    ],
    image: "/images/card/Working.png",
    reverse: true,
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-primary overflow-hidden">
      <div className="max-w-7xl container mx-auto px-6 space-y-32">
        {services.map((service, index) => (
          <motion.div
            key={index}
            className={`grid md:grid-cols-2 gap-12 items-center ${
              service.reverse ? "md:[&>div:first-child]:order-2" : ""
            }`}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: { opacity: 0, y: 50 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] },
              },
            }}
          >
            {/* 🧠 Text Section */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 50 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] },
                },
              }}
              className="space-y-6"
            >
              <span className="inline-block bg-gray-100 text-sm font-medium py-1 px-3 rounded-full">
                {service.tag}
              </span>

              <h1 className="text-4xl md:text-5xl text-gray-900 leading-tight">
                {service.title}
              </h1>

              <p className="text-lg leading-relaxed text-gray-700">
                {service.description}
              </p>

              <div className="space-y-6 pt-4">
                {service.features.map((feature, idx) => (
                  <motion.div
                    key={idx}
                    className="flex items-start gap-4"
                    variants={{
                      hidden: { opacity: 0, y: 50 },
                      show: {
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: 0.7,
                          ease: [0.25, 0.1, 0.25, 1],
                        },
                      },
                    }}
                  >
                    {feature.icon}
                    <div>
                      <h3 className="font-semibold text-gray-900 text-lg">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* 🖼️ Image Section */}
            <motion.div
              className="relative group overflow-hidden rounded-2xl aspect-square shadow-lg"
              variants={{
                hidden: { opacity: 0, y: 50 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] },
                },
              }}
            >
              <Image
                src={service.image}
                fill
                alt={service.title}
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
