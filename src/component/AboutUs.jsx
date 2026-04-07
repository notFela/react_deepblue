import { Waves } from "lucide-react";
import metrics from "../data/metrics.json";

const AboutUs = () => {
  return (
    <section id="about" className="py-20 bg-cyan-50">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Waves icon */}
        <div className="w-14 h-14 bg-[#0891b2] rounded-full flex items-center justify-center mx-auto mb-6">
          <Waves className="text-white w-6 h-6" />
        </div>

        <h2
          className="text-3xl md:text-4xl font-bold text-navy-900 mb-4"
          style={{ fontFamily: "Merriweather, serif", color: "#0c2340" }}
        >
          About DeepBlue
        </h2>
        <p className="text-slate-600 text-base leading-relaxed mb-14 max-w-2xl mx-auto">
          DeepBlue is a community of ocean enthusiasts, marine biologists, and
          conservationists dedicated to sharing the wonders of our blue planet.
          Founded in 2020, we've grown to a community of over 15,000 readers who
          care deeply about marine life and ocean conservation.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {metrics.map((m, i) => (
            <div
              key={i}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8"
            >
              <p
                className="text-4xl font-bold text-cyan-600 mb-2"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {m.value}
              </p>
              <p className="text-slate-600 text-sm">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
