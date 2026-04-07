import { Waves, Menu, X } from "lucide-react";
import React from "react";

const Navbar = ({ isOpen, setIsOpen, scrollTo }) => {
  const links = [
    { label: "Marine Life", id: "marine-life" },
    { label: "Conservation", id: "conservation" },
    { label: "Expeditions", id: "expeditions" },
    { label: "About Us", id: "about" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          className="flex items-center gap-2"
          onClick={() => scrollTo("hero")}
        >
          <div className="w-8 h-8 bg-[#0891b2] rounded-full flex items-center justify-center">
            <Waves size={16} color="white" />
          </div>
          <span
            className="font-semibold text-base text-[#0f172a] tracking-tight"
            style={{ fontFamily: "Merriweather, serif" }}
          >
            DeepBlue
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="text-sm text-[#475569] hover:text-[#0891b2] transition-colors cursor-pointer bg-transparent border-none"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("newsletter")}
            className="bg-[#0891b2] hover:bg-[#0e7490] text-white text-sm font-medium px-5 py-2 rounded-full transition-colors"
          >
            Subscribe
          </button>
        </div>

        <button
          className="md:hidden w-10 h-10 bg-[#0891b2] hover:bg-[#0e7490] rounded-full flex items-center justify-center transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <X size={18} color="white" />
          ) : (
            <Menu size={18} color="white" />
          )}
        </button>
      </div>

      {/* Mobile Full-screen Menu Overlay */}
      <div
        className={`md:hidden fixed inset-0 top-16 bg-white z-40 flex flex-col items-center justify-center gap-8 transition-all duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {links.map((link) => (
          <button
            key={link.id}
            onClick={() => {
              scrollTo(link.id);
              setIsOpen(false);
            }}
            className="text-2xl text-[#0f172a] hover:text-[#0891b2] transition-colors font-medium"
            style={{ fontFamily: "Merriweather, serif" }}
          >
            {link.label}
          </button>
        ))}
        <button
          onClick={() => {
            scrollTo("newsletter");
            setIsOpen(false);
          }}
          className="bg-[#0891b2] hover:bg-[#0e7490] text-white text-base font-medium px-8 py-3 rounded-full transition-colors mt-4"
        >
          Subscribe
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
