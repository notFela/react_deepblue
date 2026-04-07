import { Waves } from "lucide-react";
import articles from "../data/articles.json";

const marineArticles = articles.filter((a) => a.category === "Marine Life");

const MarineLife = () => {
  return (
    <section id="marine-life" className="py-20 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-[#0891b2]/10 rounded-full flex items-center justify-center">
            <Waves size={20} className="text-[#0891b2]" />
          </div>
          <h2
            className="text-3xl md:text-4xl font-bold text-[#0f172a]"
            style={{ fontFamily: "Merriweather, serif" }}
          >
            Marine Life
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {marineArticles.map((article, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="overflow-hidden h-48">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <span className="text-xs text-[#0891b2] font-medium">
                  {article.date}
                </span>
                <h3
                  className="text-lg font-bold text-[#0f172a] mt-1 mb-2 group-hover:text-[#0891b2] transition-colors"
                  style={{ fontFamily: "Merriweather, serif" }}
                >
                  {article.title}
                </h3>
                <p className="text-sm text-[#475569]">{article.excerpt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarineLife;
