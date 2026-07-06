import { motion } from "framer-motion";
import { Search, ArrowUpDown, Filter } from "lucide-react";

interface ExpenseFiltersProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  categoryFilter: string;
  setCategoryFilter: (value: string) => void;
  sortBy: "date" | "amount";
  setSortBy: (value: "date" | "amount") => void;
  categories: string[];
}

export default function ExpenseFilters({
  searchTerm,
  setSearchTerm,
  categoryFilter,
  setCategoryFilter,
  sortBy,
  setSortBy,
  categories,
}: ExpenseFiltersProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="mb-8 rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-2xl shadow-xl"
    >
      <div className="grid gap-6 lg:grid-cols-3">

        {/* Search */}

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-white/70">
            <Search size={16} />
            Search
          </label>

          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search expenses..."
            className="w-full rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-white placeholder:text-white/40 outline-none transition-all duration-300 focus:border-blue-400 focus:bg-white/10 focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        {/* Category */}

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-white/70">
            <Filter size={16} />
            Category
          </label>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-white outline-none transition-all duration-300 focus:border-cyan-400 focus:bg-white/10"
          >
            <option value="" className="text-black">
              All Categories
            </option>

            {categories.map((cat) => (
              <option
                key={cat}
                value={cat}
                className="text-black"
              >
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Sort */}

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-white/70">
            <ArrowUpDown size={16} />
            Sort By
          </label>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as "date" | "amount")
            }
            className="w-full rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-white outline-none transition-all duration-300 focus:border-purple-400 focus:bg-white/10"
          >
            <option value="date" className="text-black">
              Latest Date
            </option>

            <option value="amount" className="text-black">
              Highest Amount
            </option>
          </select>
        </div>

      </div>
    </motion.div>
  );
}