import { Fish } from "lucide-react";
import SearchBar from "./SearchBar";

const ArticleGrid = ({ articles, searchQuery, setSearchQuery }) => {
  const filtered = articles.filter((a) => {
    const q = searchQuery.toLowerCase();
    return (
      a.title.toLowerCase().includes(q) || a.author.toLowerCase().includes(q)
    );
  });

  return (
    <section id="articles" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h2
              className="text-3xl md:text-4xl font-bold text-[#0f172a]"
              style={{ fontFamily: "Merriweather, serif" }}
            >
              Latest Stories
            </h2>
            <p className="text-[#475569] mt-1 text-sm">
              {filtered.length} {filtered.length === 1 ? "story" : "stories"}{" "}
              found
            </p>
          </div>
          <SearchBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        </div>

        {/* Grid or Empty State */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((article, i) => (
              <ArticleCard key={i} article={article} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
            <Fish size={48} className="text-[#64748b]" />
            <h3
              className="text-xl font-semibold text-[#0f172a]"
              style={{ fontFamily: "Merriweather, serif" }}
            >
              No stories found
            </h3>
            <p className="text-[#475569] text-sm">
              Try a different search term.
            </p>
            <button
              onClick={() => setSearchQuery("")}
              className="mt-2 bg-[#0891b2] hover:bg-[#0e7490] text-white text-sm font-medium px-6 py-2.5 rounded-full transition-colors"
            >
              Clear Search
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ArticleGrid;
