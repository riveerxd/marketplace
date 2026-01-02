"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { StarRating } from "@/components/star-rating";
import { Badge } from "@/components/ui/badge";
import { Meme } from "@/types/meme";
import { formatPrice } from "@/lib/utils";

interface RelatedMemesProps {
  memes: Meme[];
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 },
};

export function RelatedMemes({ memes }: RelatedMemesProps) {
  if (memes.length === 0) return null;

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Related Memes</h3>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-3 gap-4"
      >
        {memes.map((meme) => (
          <motion.div key={meme.id} variants={itemVariants}>
            <Link href={`/memes/${meme.id}`}>
              <div className="glass-card overflow-hidden group hover:shadow-2xl transition-shadow">
                <div className="relative aspect-square bg-muted">
                  <Image
                    src={meme.url}
                    alt={meme.name}
                    fill
                    className="object-contain group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 100vw, 33vw"
                    loading="lazy"
                  />
                </div>
                <div className="p-3 space-y-1">
                  <p className="font-medium line-clamp-1 text-sm">{meme.name}</p>
                  <StarRating rating={meme.rating} size="sm" />
                  <p className="text-sm font-semibold">{formatPrice(meme.price)}</p>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
