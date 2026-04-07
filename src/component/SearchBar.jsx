import { Search } from "lucide-react";

const SearchBar = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className="relative w-full max-w-sm">
      <Search
        size={16}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748b]"
      />
      <input
        type="text"
        placeholder="Search articles or authors..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-[#0891b2]/30 focus:border-[#0891b2] text-[#0f172a] placeholder:text-[#64748b]"
      />
    </div>
  );
};

export default SearchBar;
