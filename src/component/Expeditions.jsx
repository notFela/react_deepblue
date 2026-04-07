import { ArrowRight } from "lucide-react";
import articles from "../data/articles.json";

const expeditionArticles = articles.filter(
  (a) => a.category === "Expeditions" || a.category === "Deep Sea",
);

const Expeditions = () => {
  return (
    <section id="expeditions" className="py-20 bg-[#0f172a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-10 flex items-center gap-4">
          <div className="w-10 h-10 bg-[#0891b2]/20 rounded-full flex items-center justify-center flex-shrink-0">
            <ArrowRight className="text-cyan-300 w-5 h-5" />
          </div>
          <div>
            <h2
              className="text-3xl md:text-4xl font-bold text-white"
              style={{ fontFamily: "Merriweather, serif" }}
            >
              Expeditions
            </h2>
            <p className="text-slate-400 mt-1 text-sm">
              Journeys to the most remote corners of the ocean
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expeditionArticles.map((article, i) => (
            <div
              key={i}
              className="relative rounded-2xl overflow-hidden h-72 group cursor-pointer"
            >
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to- from-[#0f172a] via-[#0f172a]/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="text-xs text-[#67e8f9] font-medium">
                  {article.category}
                </span>
                <h3
                  className="text-lg font-bold text-white mt-1"
                  style={{ fontFamily: "Merriweather, serif" }}
                >
                  {article.title}
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  {article.date} · {article.author}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expeditions;
