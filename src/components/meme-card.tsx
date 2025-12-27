"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingCart, Eye, ImageOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StarRating } from "@/components/star-rating";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/utils";
import { Meme } from "@/types/meme";
import { toast } from "sonner";

interface MemeCardProps {
  meme: Meme;
}

export function MemeCard({ meme }: MemeCardProps) {
  const { addItem } = useCart();
  const [imageError, setImageError] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(meme);
    toast.success(`Added "${meme.name}" to cart`);
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="glass-card overflow-hidden group"
    >
      {/* Image */}
      <Link href={`/memes/${meme.id}`}>
        <div className="relative aspect-square bg-muted overflow-hidden">
          {imageError ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <ImageOff className="h-12 w-12 text-muted-foreground" />
            </div>
          ) : (
            <img
              src={meme.url}
              alt={meme.name}
              className="absolute inset-0 w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
              onError={() => setImageError(true)}
            />
          )}
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
        </div>
      </Link>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Category Badge */}
        <Badge variant="secondary" className="text-xs">
          {meme.category}
        </Badge>

        {/* Name */}
        <Link href={`/memes/${meme.id}`}>
          <h3 className="font-semibold line-clamp-1 hover:text-primary transition-colors">
            {meme.name}
          </h3>
        </Link>

        {/* Rating */}
        <StarRating rating={meme.rating} size="sm" />

        {/* Price */}
        <p className="text-lg font-bold">{formatPrice(meme.price)}</p>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Link href={`/memes/${meme.id}`} className="flex-1">
            <Button variant="outline" size="sm" className="w-full rounded-xl">
              <Eye className="mr-2 h-4 w-4" />
              Details
            </Button>
          </Link>
          <Button
            size="sm"
            className="flex-1 rounded-xl"
            onClick={handleAddToCart}
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            Add
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
