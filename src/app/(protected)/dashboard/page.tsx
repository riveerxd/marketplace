"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Image as ImageIcon,
  Tag,
  ShoppingCart,
  Star,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { StatsCard } from "@/components/stats-card";
import { StarRating } from "@/components/star-rating";
import { useAuth } from "@/context/auth-context";
import { useCart } from "@/context/cart-context";
import { useMemes } from "@/context/memes-context";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";


export default function DashboardPage() {
  const { user } = useAuth();
  const { getTotalItems } = useCart();
  const { addItem } = useCart();
  const {
    memes,
    loading,
    categories,
    totalCount,
    topRatedMeme,
    memeOfTheDay,
  } = useMemes();

  const handleAddToCart = (meme: typeof memeOfTheDay) => {
    if (meme) {
      addItem(meme);
      toast.success(`Added "${meme.name}" to cart`);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">
          Welcome back, {user?.username}!
        </h1>
        <p className="text-muted-foreground mt-1">
          Here&apos;s what&apos;s happening in your meme marketplace
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {loading ? (
          <>
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-32 rounded-2xl" />
            ))}
          </>
        ) : (
          <>
            <StatsCard
              title="Total Memes"
              value={totalCount}
              icon={ImageIcon}
              description="Available in marketplace"
            />
            <StatsCard
              title="Categories"
              value={categories.length}
              icon={Tag}
              description="Browse by topic"
            />
            <StatsCard
              title="Cart Items"
              value={getTotalItems()}
              icon={ShoppingCart}
              description="Ready to checkout"
            />
            <StatsCard
              title="Top Rated"
              value={topRatedMeme?.rating ?? 0}
              icon={Star}
              description={topRatedMeme?.name ?? "Loading..."}
            />
          </>
        )}
      </div>

      {/* Meme of the Day */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="h-5 w-5 text-yellow-500" />
          <h2 className="text-xl font-semibold">Meme of the Day</h2>
        </div>

        {loading ? (
          <Skeleton className="h-80 rounded-2xl" />
        ) : memeOfTheDay ? (
          <div className="glass-card p-6">
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Image */}
              <div className="relative aspect-square w-full lg:w-80 rounded-xl overflow-hidden bg-muted">
                <img
                  src={memeOfTheDay.url}
                  alt={memeOfTheDay.name}
                  className="absolute inset-0 w-full h-full object-contain"
                />
              </div>

              {/* Details */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <Badge variant="secondary" className="mb-2">
                    {memeOfTheDay.category}
                  </Badge>
                  <h3 className="text-2xl font-bold mb-2">
                    {memeOfTheDay.name}
                  </h3>
                  <StarRating rating={memeOfTheDay.rating} size="lg" />
                  <p className="text-muted-foreground mt-4">
                    {memeOfTheDay.width} × {memeOfTheDay.height} px
                  </p>
                  <p className="text-3xl font-bold mt-4">
                    {formatPrice(memeOfTheDay.price)}
                  </p>
                </div>

                <div className="flex gap-3 mt-6">
                  <Button
                    size="lg"
                    className="rounded-xl"
                    onClick={() => handleAddToCart(memeOfTheDay)}
                  >
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Add to Cart
                  </Button>
                  <Link href={`/memes/${memeOfTheDay.id}`}>
                    <Button variant="outline" size="lg" className="rounded-xl">
                      View Details
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {/* CTA */}
      <div>
        <Link href="/memes">
          <Button size="lg" className="rounded-xl w-full sm:w-auto">
            Browse All Memes
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
