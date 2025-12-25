import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ApiMeme, CATEGORIES, Category, Meme } from "@/types/meme";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Generate random rating between 1-5
export function generateRating(): number {
  return Math.floor(Math.random() * 5) + 1;
}

// Generate random category from predefined list
export function generateCategory(): Category {
  const index = Math.floor(Math.random() * CATEGORIES.length);
  return CATEGORIES[index];
}

// Calculate price based on rating (rating * 25)
export function calculatePrice(rating: number): number {
  return rating * 25;
}

// Enrich API meme with rating, category, and price
// Uses seeded random based on meme ID for consistency
export function enrichMeme(apiMeme: ApiMeme): Meme {
  // Use meme ID to generate consistent random values
  const seed = parseInt(apiMeme.id, 10) || hashCode(apiMeme.id);
  const rating = (seed % 5) + 1;
  const categoryIndex = seed % CATEGORIES.length;

  return {
    ...apiMeme,
    rating,
    category: CATEGORIES[categoryIndex],
    price: calculatePrice(rating),
  };
}

// Simple hash function for string IDs
function hashCode(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

// Format price with currency
export function formatPrice(price: number): string {
  return `${price} Kč`;
}
