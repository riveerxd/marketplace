"use client";

import { useEffect, useMemo, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { Loader2, AlertCircle, Frown } from "lucide-react";
import { MemeCard } from "@/components/meme-card";
import { MemeSkeletonGrid } from "@/components/meme-skeleton";
import { Button } from "@/components/ui/button";
import { Meme, MemeFilters } from "@/types/meme";

interface MemeGridProps {
  memes: Meme[];
  loading: boolean;
  error: string | null;
  filters: MemeFilters;
  onRetry: () => void;
}

const ITEMS_PER_PAGE = 12;

export function MemeGrid({
  memes,
  loading,
  error,
  filters,
  onRetry,
}: MemeGridProps) {
  const [displayCount, setDisplayCount] = useState(ITEMS_PER_PAGE);

  const filteredMemes = useMemo(() => {
    let result = [...memes];

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter((meme) =>
        meme.name.toLowerCase().includes(searchLower)
      );
    }

    if (filters.category !== "all") {
      result = result.filter((meme) => meme.category === filters.category);
    }

    switch (filters.sort) {
      case "name-asc":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "rating-desc":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "size-desc":
        result.sort((a, b) => b.width * b.height - a.width * a.height);
        break;
    }

    return result;
  }, [memes, filters]);

  // Reset display count when filters change
  useEffect(() => {
    setDisplayCount(ITEMS_PER_PAGE);
  }, [filters.search, filters.category, filters.sort]);

  // Calculate displayed memes
  const displayedMemes = filteredMemes.slice(0, displayCount);
  const hasMore = displayCount < filteredMemes.length;

  const loadMore = () => {
    setDisplayCount((prev) => prev + ITEMS_PER_PAGE);
  };

  // Loading state
  if (loading) {
    return <MemeSkeletonGrid count={8} />;
  }

  // Error state
  if (error) {
    return (
      <div className="glass-card p-12 text-center">
        <AlertCircle className="h-12 w-12 mx-auto text-destructive mb-4" />
        <h3 className="text-lg font-semibold mb-2">Failed to load memes</h3>
        <p className="text-muted-foreground mb-4">{error}</p>
        <Button onClick={onRetry} variant="outline" className="rounded-xl">
          Try Again
        </Button>
      </div>
    );
  }

  // Empty state
  if (filteredMemes.length === 0) {
    return (
      <div className="glass-card p-12 text-center">
        <Frown className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">No memes found</h3>
        <p className="text-muted-foreground">
          Try adjusting your filters or search term
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Results count */}
      <p className="text-sm text-muted-foreground">
        Showing {displayedMemes.length} of {filteredMemes.length} memes
      </p>

      {/* Infinite Scroll Grid */}
      <InfiniteScroll
        dataLength={displayedMemes.length}
        next={loadMore}
        hasMore={hasMore}
        loader={
          <div className="flex justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        }
        endMessage={
          filteredMemes.length > ITEMS_PER_PAGE && (
            <p className="text-center text-sm text-muted-foreground py-4">
              All {filteredMemes.length} memes loaded
            </p>
          )
        }
        scrollThreshold={0.8}
        style={{ overflow: "visible" }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {displayedMemes.map((meme) => (
            <div key={meme.id}>
              <MemeCard meme={meme} />
            </div>
          ))}
        </div>
      </InfiniteScroll>
    </div>
  );
}
