"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const clients = [
  "/images/logo/logo1.png",
  "/images/logo/logo2.png",
  "/images/logo/logo3.png",
  "/images/logo/logo4.png",
  "/images/logo/logo5.png",
  "/images/logo/logo6.png",
];

export const ClientLogos = () => {
  return (
    <div className="py-24 overflow-hidden">
      <div className="text-center mb-12 text-gray-700 font-semibold text-xl">
        Worked with world&apos;s leading companies
      </div>

      <div className="mx-auto w-full relative">
        <motion.div
          animate={{ x: ["0%", "-100%"] }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex gap-16 items-center whitespace-nowrap"
        >
          {[...clients, ...clients].map((logo, index) => (
            <div
              key={index}
              className="relative h-14 w-36 md:h-16 md:w-44 flex-shrink-0 opacity-70 hover:opacity-100 transition"
              aria-label="client-logo"
            >
              <Image
                src={logo}
                alt="Client logo"
                fill
                sizes="(max-width: 768px) 100px, 150px"
                className="object-contain"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
