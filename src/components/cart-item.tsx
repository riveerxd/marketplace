"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/star-rating";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/utils";
import { CartItem as CartItemType } from "@/types/meme";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { addItem, decreaseCount, removeItem } = useCart();
  const { meme, quantity } = item;
  const lineTotal = meme.price * quantity;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="glass-card p-4"
    >
      <div className="flex gap-4">
        {/* Image */}
        <Link href={`/memes/${meme.id}`}>
          <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-muted shrink-0">
            <Image
              src={meme.url}
              alt={meme.name}
              fill
              className="object-contain"
              sizes="80px"
            />
          </div>
        </Link>

        {/* Details */}
        <div className="flex-1 min-w-0">
          <Link href={`/memes/${meme.id}`}>
            <h3 className="font-semibold line-clamp-1 hover:text-primary transition-colors">
              {meme.name}
            </h3>
          </Link>
          <StarRating rating={meme.rating} size="sm" className="mt-1" />
          <p className="text-sm text-muted-foreground mt-1">
            {formatPrice(meme.price)} each
          </p>
        </div>

        {/* Quantity Controls */}
        <div className="flex flex-col items-end justify-between">
          <p className="text-lg font-bold">{formatPrice(lineTotal)}</p>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 rounded-lg"
              onClick={() => decreaseCount(meme.id)}
            >
              <Minus className="h-4 w-4" />
            </Button>

            <span className="w-8 text-center font-medium">{quantity}</span>

            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 rounded-lg"
              onClick={() => addItem(meme)}
            >
              <Plus className="h-4 w-4" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-lg text-destructive hover:text-destructive hover:bg-destructive/10"
              onClick={() => removeItem(meme.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
