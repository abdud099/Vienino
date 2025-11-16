"use client";
import React from "react";
import Image from "next/image";
import { Button } from "../ui/button";

const Contact = () => {
  return (
    <section className="py-24 bg-[#fdfdfd] " id="contact">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* LEFT SIDE FORM */}
        <div>
          <span className="inline-block px-4 py-1 rounded-full bg-gray-100 text-gray-800 text-sm mb-5">
            Let’s build something together
          </span>

          <h2 className="text-5xl font-semibold text-gray-900 mb-6">
            Get in Touch
          </h2>

          <p className="text-gray-600 text-lg max-w-xl mb-10 leading-relaxed">
            Whether you&apos;re planning a full rebrand, launching a new site,
            or just exploring ideas — we’re here to help. Tell us what you need,
            and we’ll get back to you shortly.
          </p>

          <form className="space-y-6">
            {/* Names Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 mb-2">Firstname *</label>
                <input
                  type="text"
                  required
                  placeholder="Your Firstname"
                  className="w-full px-4 py-3 rounded-full border border-gray-300 focus:ring-2 focus:ring-black outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Lastname *</label>
                <input
                  type="text"
                  required
                  placeholder="Your Lastname"
                  className="w-full px-4 py-3 rounded-full border border-gray-300 focus:ring-2 focus:ring-black outline-none"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 mb-2">Email *</label>
              <input
                type="email"
                required
                placeholder="Your Email"
                className="w-full px-4 py-3 rounded-full border border-gray-300 focus:ring-2 focus:ring-black outline-none"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-gray-700 mb-2">Message *</label>
              <textarea
                required
                placeholder="Type your message..."
                rows={5}
                className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:ring-2 focus:ring-black outline-none"
              />
            </div>

            {/* Button */}
            <Button className="w-full md:w-auto bg-[#bada64] text-[#1b4e50] font-semibold px-60 py-4 rounded-full hover:bg-[#a8cc56] transition cursor-pointer shadow-md">
              Contact us
            </Button>
          </form>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="relative w-full h-[650px] rounded-3xl overflow-hidden">
          <Image
            src="/images/card/Colleagues.png"
            alt="Contact"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Contact;
