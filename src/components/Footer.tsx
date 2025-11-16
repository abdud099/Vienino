"use client";

import Link from "next/link";
import React from "react";

interface LinkGroup {
  title: string;
  links: { label: string; href: string }[];
}

const footerLinks: LinkGroup[] = [
  {
    title: "Explore",
    links: [
      { label: "Dashboard", href: "/dashboard" },
      { label: "Marketplace", href: "/marketplace" },
      { label: "Designers", href: "/designers" },
    ],
  },
  {
    title: "Learn & Get Help",
    links: [
      { label: "Support", href: "/support" },
      { label: "University", href: "/university" },
      { label: "Courses", href: "/courses" },
      { label: "Blog", href: "/blog" },
      { label: "Ebooks", href: "/ebooks" },
      { label: "Forum", href: "/forum" },
      { label: "Community", href: "/community" },
      { label: "Developers", href: "/developers" },
      { label: "Wishlist", href: "/wishlist" },
      { label: "Status", href: "/status" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Sitemap", href: "/sitemap" },
      { label: "Become an Affiliate", href: "/affiliate" },
    ],
  },
];

const policiesLinks: LinkGroup = {
  title: "Terms & Policies",
  links: [
    { label: "Terms of Service", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Cookie Policy", href: "/cookies" },
    { label: "Cookie Preferences", href: "/cookie-preferences" },
  ],
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-10 pb-0 text-sm">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        {/* Top Columns */}
        <div className="pt-10 grid grid-cols-2 md:grid-cols-5 gap-y-10 md:gap-x-10 lg:gap-x-20">
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="font-bold text-gray-900 mb-4">{group.title}</h3>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-gray-600 hover:text-gray-900 hover:underline transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Social + Terms Column */}
          <div className="col-span-2 md:col-span-1 space-y-10">
            {/* Social */}
            <div>
              <h3 className="font-bold text-gray-900 mb-4">Social</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2 hover:text-gray-900 transition-colors">
                  <span className="w-5 text-center">W</span> Webflow
                </li>
                <li className="flex items-center gap-2 hover:text-gray-900 transition-colors">
                  <span className="w-5 text-center">⮞</span> Marketplace
                </li>
                <li className="flex items-center gap-2 hover:text-gray-900 transition-colors">
                  <span className="w-5 text-center">t</span> Twitter
                </li>
                <li className="flex items-center gap-2 hover:text-gray-900 transition-colors">
                  <span className="w-5 text-center">f</span> Facebook
                </li>
                <li className="flex items-center gap-2 hover:text-gray-900 transition-colors">
                  <span className="w-5 text-center">i</span> Instagram
                </li>
                <li className="flex items-center gap-2 hover:text-gray-900 transition-colors">
                  <span className="w-5 text-center">y</span> YouTube
                </li>
                <li className="flex items-center gap-2 hover:text-gray-900 transition-colors">
                  <span className="w-5 text-center">c</span> TikTok
                </li>
              </ul>
            </div>

            {/* Policies */}
            <div>
              <h3 className="font-bold text-gray-900 mb-4">
                {policiesLinks.title}
              </h3>
              <ul className="space-y-2">
                {policiesLinks.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-gray-600 hover:text-gray-900 hover:underline transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex justify-between items-center pt-10 pb-8 text-xs flex-wrap mt-10">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <div className="font-bold text-sm text-gray-900">Vienino</div>
            <span className="text-gray-500">© 2025 All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
