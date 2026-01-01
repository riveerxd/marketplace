"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FilterBar } from "@/components/filter-bar";
import { MemeGrid } from "@/components/meme-grid";
import { useMemes } from "@/context/memes-context";
import { useDebounce } from "@/hooks/use-debounce";
import { MemeFilters } from "@/types/meme";

export default function MemesPage() {
  const { memes, loading, error, refetch } = useMemes();
  const [filters, setFilters] = useState<MemeFilters>({
    search: "",
    category: "all",
    sort: "name-asc",
  });

  // Debounce search input by 300ms
  const debouncedFilters = {
    ...filters,
    search: useDebounce(filters.search, 300),
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Meme Collection</h1>
        <p className="text-muted-foreground mt-1">
          Browse and add memes to your cart
        </p>
      </div>

      {/* Filter Bar */}
      <FilterBar filters={filters} onFiltersChange={setFilters} />

      {/* Meme Grid */}
      <MemeGrid
        memes={memes}
        loading={loading}
        error={error}
        filters={debouncedFilters}
        onRetry={refetch}
      />
    </motion.div>
  );
}
