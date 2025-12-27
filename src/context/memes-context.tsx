"use client";

import {
  createContext,
  useContext,
  ReactNode,
  useMemo,
} from "react";
import { useFetch } from "@/hooks/use-fetch";
import { enrichMeme } from "@/lib/utils";
import { ApiResponse, Category, CATEGORIES, Meme } from "@/types/meme";

interface MemesContextType {
  memes: Meme[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
  getMemeById: (id: string) => Meme | undefined;
  getMemesByCategory: (category: Category, excludeId?: string) => Meme[];
  categories: readonly Category[];
  totalCount: number;
  topRatedMeme: Meme | null;
  memeOfTheDay: Meme | null;
}

const MemesContext = createContext<MemesContextType | undefined>(undefined);

const API_URL = "https://api.imgflip.com/get_memes";

export function MemesProvider({ children }: { children: ReactNode }) {
  const { data, loading, error, refetch } = useFetch<ApiResponse>(API_URL);

  const memes = useMemo(() => {
    if (!data?.success || !data?.data?.memes) return [];
    return data.data.memes.map(enrichMeme);
  }, [data]);

  const getMemeById = (id: string) => {
    return memes.find((meme) => meme.id === id);
  };

  const getMemesByCategory = (category: Category, excludeId?: string) => {
    return memes
      .filter((meme) => meme.category === category && meme.id !== excludeId)
      .slice(0, 3);
  };

  const totalCount = memes.length;

  const topRatedMeme = useMemo(() => {
    if (memes.length === 0) return null;
    return memes.reduce((top, meme) =>
      meme.rating > top.rating ? meme : top
    );
  }, [memes]);

  // just pick a random meme with 5 stars for featured section
  const memeOfTheDay = useMemo(() => {
    if (memes.length === 0) return null;
    const fiveStars = memes.filter(m => m.rating === 5);
    return fiveStars.length > 0 ? fiveStars[0] : memes[0];
  }, [memes]);

  return (
    <MemesContext.Provider
      value={{
        memes,
        loading,
        error,
        refetch,
        getMemeById,
        getMemesByCategory,
        categories: CATEGORIES,
        totalCount,
        topRatedMeme,
        memeOfTheDay,
      }}
    >
      {children}
    </MemesContext.Provider>
  );
}

export function useMemes() {
  const context = useContext(MemesContext);
  if (!context) {
    throw new Error("useMemes must be used within MemesProvider");
  }
  return context;
}
