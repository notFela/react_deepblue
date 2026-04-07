import { Waves } from "lucide-react";

const Footer = ({ scrollTo }) => {
  const links = [
    { label: "Marine Life", id: "marine-life" },
    { label: "Conservation", id: "conservation" },
    { label: "Expeditions", id: "expeditions" },
    { label: "About Us", id: "about" },
  ];

  return (
    <footer className="bg-[#0f172a] text-slate-400 pt-14 pb-6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-slate-800">
          {/* Logo + About (spans 2 cols) */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#0891b2] rounded-full flex items-center justify-center">
                <Waves size={16} color="white" />
              </div>
              <span className="text-white font-semibold">DeepBlue</span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Exploring the ocean's wonders through storytelling, science, and
              conservation advocacy.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">
              Navigation
            </h4>
            <ul className="flex flex-col gap-3">
              {links.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-sm hover:text-[#0891b2] transition-colors bg-transparent border-none cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Follow Us</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li>
                <a href="#" className="hover:text-[#0891b2] transition-colors">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#0891b2] transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#0891b2] transition-colors">
                  YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 text-center text-xs text-slate-600">
          © {new Date().getFullYear()} DeepBlue. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
