"use client";

import { Button } from "@/components/ui/button";
import { Loader, Menu } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
  openNav: () => void;
}

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "About", href: "#about" },
  { name: "Blog", href: "#blog" },
  { name: "Contact", href: "#contact" },
];

const Navbar = ({ openNav }: Props) => {
  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="top-0 left-0 right-0 z-50 bg-[#1c4b41] backdrop-blur-sm border-b border-white/10"
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 bg-[#bada64] text-white rounded-lg flex items-center justify-center">
              <Loader className="w-5 h-5 text-white" />
            </div>
            <span className="text-white text-xl font-light">Vienino</span>
          </motion.div>

          {/* Nav Links */}
          <motion.div
            className="hidden md:flex items-center gap-8 text-white"
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: {
                transition: {
                  staggerChildren: 0.08,
                  delayChildren: 0.3,
                },
              },
            }}
          >
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                variants={{
                  hidden: { opacity: 0, y: -10 },
                  show: { opacity: 1, y: 0 },
                }}
                className="relative font-medium text-white hover:text-[#bada64] transition-colors duration-200"
              >
                {link.name}
                <span className="absolute bottom-[-4px] left-0 w-0 h-[1.5px] bg-[#bada64] transition-all duration-300 group-hover:w-full" />
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Button
              size="lg"
              className="bg-[#c8ec64] text-[#344e41] text-base hover:bg-[#c8ec64]/80 font-medium rounded-full transition-colors duration-200 hidden md:inline-flex"
            >
              More Templates
            </Button>
          </motion.div>
        </div>
        <div
          onClick={openNav}
          className="flex md:hidden justify-end items-center relative mt-[-2rem]"
        >
          <Menu className="w-[2rem] md:hidden h-[2rem] cursor-pointer text-white" />
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
