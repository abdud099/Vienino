"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const cards = [
  {
    title: "Design decisions driven by strategy and know-how, not guesswork.",
    image: "/images/card/unsplash.jpg",
    bgColor: "bg-[#f6f5f3]",
  },
  {
    title:
      "On-time, on-brand, and built to perform from day one for your business.",
    image: "/images/card/Workspace.png",
    bgColor: "bg-[#bada64]",
  },
  {
    title: "Experiences crafted to connect, convert, and stay memorable.",
    image: "/images/card/unsplash3.jpg",
    bgColor: "bg-[#f6f5f3]",
  },
];

export default function DesignCards() {
  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-6 sm:px-8 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className={`${card.bgColor} rounded-2xl p-8 md:p-10 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between text-center md:text-left`}
            >
              <h3 className="text-xl sm:text-2xl font-semibold mb-6 leading-snug tracking-wide text-gray-900">
                {card.title}
              </h3>

              <div className="relative w-full h-[200px] sm:h-[260px] rounded-xl overflow-hidden mt-4">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
