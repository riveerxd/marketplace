"use client";

import { Search, X } from "lucide-react";
import { CATEGORIES, Category, MemeFilters, SortOption } from "@/types/meme";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface FilterBarProps {
  filters: MemeFilters;
  onFiltersChange: (filters: MemeFilters) => void;
}

export function FilterBar({ filters, onFiltersChange }: FilterBarProps) {
  const hasActiveFilters =
    filters.search !== "" ||
    filters.category !== "all" ||
    filters.sort !== "name-asc";

  const clearFilters = () => {
    onFiltersChange({
      search: "",
      category: "all",
      sort: "name-asc",
    });
  };

  return (
    <div className="glass-card p-4">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search memes..."
            value={filters.search}
            onChange={(e) =>
              onFiltersChange({ ...filters, search: e.target.value })
            }
            className="pl-10 rounded-xl bg-background/50"
          />
        </div>

        {/* Category Filter */}
        <Select
          value={filters.category}
          onValueChange={(value) =>
            onFiltersChange({
              ...filters,
              category: value as Category | "all",
            })
          }
        >
          <SelectTrigger className="w-full lg:w-[180px] rounded-xl bg-background/50">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent className="glass">
            <SelectItem value="all">All Categories</SelectItem>
            {CATEGORIES.map((category) => (
              <SelectItem key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Sort */}
        <Select
          value={filters.sort}
          onValueChange={(value) =>
            onFiltersChange({ ...filters, sort: value as SortOption })
          }
        >
          <SelectTrigger className="w-full lg:w-[180px] rounded-xl bg-background/50">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent className="glass">
            <SelectItem value="name-asc">Name A-Z</SelectItem>
            <SelectItem value="rating-desc">Rating (High to Low)</SelectItem>
            <SelectItem value="size-desc">Size (Largest)</SelectItem>
          </SelectContent>
        </Select>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="icon"
            onClick={clearFilters}
            className="rounded-xl shrink-0"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
