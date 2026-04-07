import { Calendar, User, ChevronRight } from "lucide-react";

const ArticleCard = ({ article }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 group">
      {/* Image */}
      <div className="relative overflow-hidden h-52">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 bg-[#0891b2] text-white text-xs font-medium px-3 py-1 rounded-full">
          {article.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-4 text-xs text-[#64748b] mb-3">
          <span className="flex items-center gap-1">
            <Calendar size={12} /> {article.date}
          </span>
          <span className="flex items-center gap-1">
            <User size={12} /> {article.author}
          </span>
        </div>

        <h3
          className="text-xl font-bold text-[#0f172a] mb-2 group-hover:text-[#0891b2] transition-colors leading-snug"
          style={{ fontFamily: "Merriweather, serif" }}
        >
          {article.title}
        </h3>

        <p className="text-sm text-[#475569] leading-relaxed mb-4">
          {article.excerpt}
        </p>

        <button className="inline-flex items-center gap-1 text-sm text-[#0891b2] hover:text-[#0e7490] font-medium transition-colors">
          Read Story <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default ArticleCard;
