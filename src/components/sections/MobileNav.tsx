import { X } from "lucide-react";
import Link from "next/link";

interface Props {
  nav: boolean;
  closeNav: () => void;
}

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "About", href: "#about" },
  { name: "Blog", href: "#blog" },
  { name: "Contact", href: "#contact" },
];

const MobileNav = ({ nav, closeNav }: Props) => {
  const navAnimation = nav ? "translate-x-0" : "-translate-x-full";

  return (
    <div
      className={`fixed top-0 left-0 w-full h-full z-[10000] transform ${navAnimation} transition-transform duration-300 md:hidden`}
      style={{
        backdropFilter: "blur(10px)",
        backgroundColor: "rgba(0,0,0,0.4)",
      }}
    >
      {/* Nav Links */}
      <div className="w-full h-full flex flex-col items-center justify-center gap-8">
        {navLinks.map((link) => (
          <Link key={link.name} href={link.href} onClick={closeNav}>
            <div className="nav-link-mobile uppercase text-white text-2xl font-semibold hover:text-[#bada64] transition-colors duration-200">
              {link.name}
            </div>
          </Link>
        ))}
      </div>

      {/* Close Button */}
      <div
        onClick={closeNav}
        className="absolute top-8 right-8 w-8 h-8 text-white cursor-pointer"
      >
        <X size={32} />
      </div>
    </div>
  );
};

export default MobileNav;
