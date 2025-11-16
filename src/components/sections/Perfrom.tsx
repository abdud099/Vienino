"use client";

import { useRef } from "react";
import Image from "next/image";
import { Button } from "../ui/button";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

// Image Paths
const IMAGE_PATHS = {
  MIRROR: "/images/card/Close-Up.png",
  MODEL_BLACK: "/images/card/space.png",
  SKINCARE: "/images/card/Portrait.png",
  Display: "/images/card/Display.png",
  DESIGNERS: "/images/card/Scene.png",
  MODEL_WHITE: "/images/card/Fashion-Portrait.png",
};

export default function Perfrom() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    clipAnimation.to(".mask-clip-path", {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
      x: "-50%",
      ease: "power2.out",
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full mx-auto py-20 lg:py-28 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <h2 className="text-4xl md:text-5xl mb-6 font-semibold leading-tight">
          We build brands that feel <br /> human and perform with <br />{" "}
          purpose.
        </h2>

        <p className="text-gray-700 max-w-3xl mb-12 leading-tight text-lg">
          Our approach is guided by a set of core principles that shape how we
          think, collaborate, and deliver. They ensure every project is
          strategic, user-focused, and built for long-term impact – no matter
          the scale or scope.
        </p>
        {/* ---------------- TOP BUTTON ---------------- */}
        <div className="max-w-3xl mb-16 lg:mb-20">
          <Button className="bg-[#D5FF4F] text-[#1b4e50] font-semibold px-6 py-6 rounded-full hover:bg-[#c4f043] transition cursor-pointer shadow-md">
            Get in Touch
          </Button>
        </div>

        <div className="relative h-[650px] md:h-[800px] lg:h-[900px] xl:h-[1000px]">
          <div className="absolute top-0 left-0 hidden md:block lg:w-[22%] aspect-[3/5] -translate-x-1/4 md:-translate-x-1/1 rounded-xl shadow-xl overflow-hidden z-10">
            <Image
              src={IMAGE_PATHS.MIRROR}
              alt="Mirror"
              fill
              className="object-cover"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="absolute md:-top-10 md:left-22 w-[35%] lg:w-[18%] aspect-[3/3] -translate-x-1/4 md:-translate-x-1/3 rounded-xl shadow-xl overflow-hidden z-20"
          >
            <Image
              src={IMAGE_PATHS.MODEL_BLACK}
              alt="Model Black"
              fill
              className="object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="absolute top-32 md:top-49 -left-20 md:left-4 w-[50%] lg:w-[18%] aspect-[3/4] rounded-xl shadow-xl overflow-hidden z-30"
          >
            <Image
              src={IMAGE_PATHS.SKINCARE}
              alt="Skincare"
              fill
              className="object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="absolute top-10 left-63 w-[50%] md:w-[35%] hidden md:block lg:w-[22%] aspect-[3/4] rounded-xl shadow-xl overflow-hidden z-30"
          >
            <Image
              src={IMAGE_PATHS.Display}
              alt="Skincare"
              fill
              className="object-cover "
            />
          </motion.div>

          <div className="mask-clip-path absolute -top-5 left-[31%] md:left-[44%] w-[45%] lg:w-[50%] aspect-[3/7] md:aspect-[3/4] rounded-xl shadow-xl overflow-hidden z-30">
            <Image
              src={IMAGE_PATHS.DESIGNERS}
              alt="Skincare"
              fill
              className="object-cover"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="absolute top-0 right-0 md:-right-30 w-[40%] lg:w-[22%] aspect-[3/5] translate-x-1/2 md:translate-x-1/3 rounded-xl shadow-xl overflow-hidden z-10"
          >
            <Image
              src={IMAGE_PATHS.MODEL_WHITE}
              alt="Model White"
              fill
              className="object-cover hover:scale-105 duration-300"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
