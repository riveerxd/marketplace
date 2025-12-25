// Categories available for memes
export const CATEGORIES = [
  "animals",
  "celebrities",
  "gaming",
  "school",
  "random",
] as const;

export type Category = (typeof CATEGORIES)[number];

// Raw meme data from API
export interface ApiMeme {
  id: string;
  name: string;
  url: string;
  width: number;
  height: number;
  box_count: number;
}

// Enriched meme with additional fields
export interface Meme extends ApiMeme {
  rating: number; // 1-5
  category: Category;
  price: number; // rating * 25
}

// Cart item with quantity
export interface CartItem {
  meme: Meme;
  quantity: number;
}

// User authentication state
export interface User {
  username: string;
  loggedIn: boolean;
}

// API response structure
export interface ApiResponse {
  success: boolean;
  data: {
    memes: ApiMeme[];
  };
}

// Sort options for meme list
export type SortOption = "name-asc" | "rating-desc" | "size-desc";

// Filter state for meme list
export interface MemeFilters {
  search: string;
  category: Category | "all";
  sort: SortOption;
}
