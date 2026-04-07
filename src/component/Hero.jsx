import { ArrowRight } from "lucide-react";
import React from "react";

const Hero = ({ scrollTo }) => {
  return (
    <section
      id="hero"
      className="min-h-screen bg-[#0f172a] flex items-center justify-center px-6 py-20"
    >
      <div className="max-w-3xl w-full text-center">
        {/* Badge */}
        <div className="inline-block mb-6">
          <span className="border border-[#0891b2] text-[#67e8f9] text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full">
            Ocean Conservation Blog
          </span>
        </div>

        {/* Heading */}
        <h1
          className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6"
          style={{ fontFamily: "Merriweather, serif" }}
        >
          Discover the Secrets of the{" "}
          <span className="text-[#0891b2]">Deep</span>
        </h1>

        {/* Subtext */}
        <p
          className="text-[#475569] text-base md:text-lg leading-relaxed mb-10 max-w-xl mx-auto"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Exploring the mysteries of marine life, from the coral reefs to the
          abyssal plains. Join us in protecting our blue planet.
        </p>
        {/* button */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => scrollTo("articles")}
            className="inline-flex items-center justify-center gap-2 bg-[#0891b2] hover:bg-[#0e7490] text-white font-semibold px-8 py-3.5 rounded-full transition-colors w-full sm:w-auto"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Start Reading <ArrowRight size={16} />
          </button>
          <button
            onClick={() => scrollTo("articles")}
            className="inline-flex items-center justify-center gap-2 bg-[#1e293b] hover:bg-[#334155] text-white font-semibold px-8 py-3.5 rounded-full transition-colors w-full sm:w-auto"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Latest Issue
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
