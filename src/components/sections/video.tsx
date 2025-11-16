"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Play } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

const Video = () => {
  const [showVideo, setShowVideo] = useState(false);
  const imageRef = useRef<HTMLDivElement>(null);

  // Scroll Animation
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.4]);

  return (
    <div className="w-full px-4">
      <motion.div
        ref={imageRef}
        style={{ scale }}
        className="
          relative 
          w-full
          max-w-[900px]
          mx-auto 
          rounded-2xl 
          overflow-hidden 
          shadow-2xl 
          will-change-transform
          aspect-[16/9]   /* 🔥 Mobile Height Fix */
        "
      >
        <Image
          src="/images/card/unsplash3.jpg"
          alt="Hero Background"
          fill
          priority
          className="object-cover object-center rounded-2xl"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 rounded-2xl"></div>

        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={() => setShowVideo(true)}
            className="
              flex items-center justify-center 
              w-14 h-14 
              md:w-16 md:h-16 
              rounded-full 
              bg-[#bada64] 
              hover:bg-[#bada64]/90 
              shadow-lg 
              transition-all 
              duration-300 
              hover:scale-110
            "
          >
            <Play className="w-7 h-7 md:w-8 md:h-8 text-[#1c4b41] cursor-pointer" />
          </button>
        </div>
      </motion.div>

      {/* Video Modal */}
      {showVideo && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-3">
          <div className="relative w-full max-w-4xl aspect-video rounded-xl overflow-hidden shadow-2xl">
            <iframe
              src="https://www.youtube.com/embed/YOUR_VIDEO_ID?autoplay=1"
              title="YouTube video"
              allow="autoplay; encrypted-media"
              allowFullScreen
              className="w-full h-full"
            />

            {/* Close Button */}
            <button
              onClick={() => setShowVideo(false)}
              className="
                absolute top-2 right-2 
                bg-white/90 
                text-black 
                w-9 h-9 
                md:w-10 md:h-10
                rounded-full 
                flex items-center 
                justify-center 
                text-lg md:text-xl 
                font-bold 
                hover:bg-white
              "
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Video;
