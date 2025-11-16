"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

const templates = [
  {
    author: "Sharron",
    studio: "Kitpro Studio",
    price: "$29 USD",
    avatar: "/images/logo/avatar1.png",
    img: "/images/projects/project1.png",
  },
  {
    author: "Craftlio",
    studio: "Ninetyflow",
    price: "$79 USD",
    avatar: "/images/logo/avatar2.png",
    img: "/images/projects/project2.png",
  },
  {
    author: "Arrow Studio",
    studio: "FlowCrafty",
    price: "$99 USD",
    avatar: "/images/logo/avatar3.png",
    img: "/images/projects/project3.png",
  },
  {
    author: "Bright Form",
    studio: "Zafre Media",
    price: "$169 USD",
    avatar: "/images/logo/avatar4.png",
    img: "/images/projects/project4.png",
  },
];

const templates2 = [
  {
    author: "Degree",
    studio: "Trinker Media",
    price: "$99 USD",
    avatar: "/images/logo/avatar1.png",
    img: "/images/projects/project5.png",
  },
  {
    author: "Supify",
    studio: "Trinker Media",
    price: "$49 USD",
    avatar: "/images/logo/avatar2.png",
    img: "/images/projects/project6.png",
  },
  {
    author: "Figfolio",
    studio: "Trinker Media",
    price: "$49 USD",
    avatar: "/images/logo/avatar3.png",
    img: "/images/projects/project7.png",
  },
  {
    author: "SuperflowX",
    studio: "Trinker Media",
    price: "$49 USD",
    avatar: "/images/logo/avatar4.png",
    img: "/images/projects/project8.png",
  },
];

export default function SimilarTemplates() {
  return (
    <section className="bg-white py-16 border-t border-gray-100">
      {/* ----------- SECTION 1 ----------- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-2">
          <h2 className="text-[22px] md:text-lg font-semibold text-gray-900 tracking-tighter">
            Similar templates
          </h2>
          <a
            href="#"
            className="flex items-center gap-1 text-black text-sm font-medium hover:underline"
          >
            Browse all <ChevronRight className="w-4 h-4" />
          </a>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {templates.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.2 }}
              className="rounded-xl transition-all duration-200 overflow-hidden group cursor-pointer"
            >
              {/* Image with hover overlay */}
              <div className="relative w-full h-64 sm:h-80 md:h-[430px] overflow-hidden">
                <Image
                  src={item.img}
                  alt={item.author}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="px-4 py-2.5 bg-white text-gray-900 text-sm font-semibold rounded-full shadow-md hover:bg-gray-100 transition">
                    View Template
                  </button>
                </div>
              </div>

              {/* Card Info */}
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Image
                      src={item.avatar}
                      alt={item.author}
                      width={28}
                      height={28}
                      className="rounded-full object-cover"
                    />
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">
                        {item.author}
                      </h3>
                      <p className="text-xs text-gray-500">{item.studio}</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-gray-800">
                    {item.price}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ----------- SECTION 2 ----------- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-20">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-2">
          <h2 className="text-[22px] md:text-lg font-semibold text-gray-900 tracking-tighter">
            More by Trinker Media
          </h2>
          <a
            href="#"
            className="flex items-center gap-1 text-black text-sm font-medium hover:underline"
          >
            All templates{" "}
            <span className="hidden md:block">by Trinker Media</span>{" "}
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {templates2.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.2 }}
              className="rounded-xl transition-all duration-200 overflow-hidden group cursor-pointer"
            >
              {/* Image with hover overlay */}
              <div className="relative w-full h-64 sm:h-80 md:h-[430px] overflow-hidden">
                <Image
                  src={item.img}
                  alt={item.author}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="px-4 py-2.5 bg-white text-gray-900 text-sm font-semibold rounded-full shadow-md hover:bg-gray-100 transition">
                    View Template
                  </button>
                </div>
              </div>

              {/* Card Info */}
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Image
                      src={item.avatar}
                      alt={item.author}
                      width={28}
                      height={28}
                      className="rounded-full object-cover"
                    />
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">
                        {item.author}
                      </h3>
                      <p className="text-xs text-gray-500">{item.studio}</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-gray-800">
                    {item.price}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
