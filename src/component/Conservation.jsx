import { Waves } from "lucide-react";
import articles from "../data/articles.json";

const conservationArticles = articles.filter(
  (a) => a.category === "Conservation",
);

const Conservation = () => {
  return (
    <section id="conservation" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
            <Waves className="text-green-600 text-lg"></Waves>
          </div>
          <h2
            className="text-3xl md:text-4xl font-bold text-[#0f172a]"
            style={{ fontFamily: "Merriweather, serif" }}
          >
            Conservation
          </h2>
        </div>

        <div className="flex flex-col gap-8">
          {conservationArticles.map((article, i) => (
            <div
              key={i}
              className="flex flex-col md:flex-row gap-6 bg-[#f8fafc] rounded-2xl overflow-hidden hover:shadow-md transition-shadow group"
            >
              <div className="md:w-64 h-52 md:h-auto overflow-hidden flex-shrink-0">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col justify-center">
                <span className="text-xs text-green-600 font-medium mb-2">
                  {article.category}
                </span>
                <h3
                  className="text-xl font-bold text-[#0f172a] mb-3"
                  style={{ fontFamily: "Merriweather, serif" }}
                >
                  {article.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed mb-4">
                  {article.excerpt}
                </p>
                <div className="flex items-center gap-4 text-xs text-[#64748b]">
                  <span>{article.date}</span>
                  <span>by {article.author}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Conservation;
