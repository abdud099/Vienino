"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Video from "./video";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex flex-col items-center justify-start overflow-hidden bg-[#1c4b41] pt-28 pb-20"
    >
      {/* Text Content */}
      <div className="max-w-4xl text-center text-white px-6 tracking-tight">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl mb-6 leading-tight"
        >
          Creative solutions that move modern brands forward.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-base md:text-lg text-white/90 mb-10 max-w-3xl mx-auto leading-relaxed tracking-wide"
        >
          We are a strategy-led design studio helping ambitious businesses stand
          out, connect with their audience, and grow through thoughtful
          branding, impactful web design, and immersive digital experiences that
          drive real results.
        </motion.p>

        {/* 🔹 Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-row gap-4 justify-center"
        >
          <Button
            size="sm"
            className="bg-[#bada64] text-[#344e41] px-8 py-6 text-base hover:bg-[#bada64]/80 rounded-full transition-colors duration-200 cursor-pointer shadow-lg"
          >
            Our Services
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="rounded-full border bg-white/10 border-white/30 text-white hover:bg-white/20 hover:border-white/50 shadow-lg text-base px-8 py-6 transition-all duration-300 backdrop-blur-sm cursor-pointer"
          >
            Get in Touch
          </Button>
        </motion.div>
      </div>

      {/* Video Section */}
      <div className="md:min-h-screen w-full flex items-center justify-center mt-16 px-6">
        <Video />
      </div>
    </section>
  );
};

export default Hero;
