"use client";

import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ShoppingCart, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StarRating } from "@/components/star-rating";
import { RelatedMemes } from "@/components/related-memes";
import { useMemes } from "@/context/memes-context";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/utils";

interface MemeDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function MemeDetailPage({ params }: MemeDetailPageProps) {
  const { id } = use(params);
  const router = useRouter();
  const { getMemeById, getMemesByCategory, loading } = useMemes();
  const { addItem } = useCart();

  const meme = getMemeById(id);
  const relatedMemes = meme ? getMemesByCategory(meme.category, meme.id) : [];

  const handleAddToCart = () => {
    if (meme) {
      addItem(meme);
      toast.success(`Added "${meme.name}" to cart`);
    }
  };

  // loading
  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  // Not found state
  if (!meme) {
    return (
      <div className="glass-card p-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Meme Not Found</h2>
        <p className="text-muted-foreground mb-6">
          The meme you&apos;re looking for doesn&apos;t exist or has been removed.
        </p>
        <Link href="/memes">
          <Button className="rounded-xl">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Memes
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={() => router.back()}
        className="rounded-xl"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back
      </Button>

      {/* Main Content */}
      <div className="glass-card p-6">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="relative aspect-square w-full lg:w-96 rounded-xl overflow-hidden bg-muted"
          >
            <Image
              src={meme.url}
              alt={meme.name}
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 384px"
              priority
            />
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex-1 space-y-4"
          >
            <Badge variant="secondary" className="text-sm">
              {meme.category}
            </Badge>

            <h1 className="text-3xl font-bold">{meme.name}</h1>

            <StarRating rating={meme.rating} size="lg" />

            <div className="text-muted-foreground">
              <p>Dimensions: {meme.width} × {meme.height} px</p>
              <p>Template boxes: {meme.box_count}</p>
            </div>

            <p className="text-4xl font-bold">{formatPrice(meme.price)}</p>

            <div className="flex flex-wrap gap-3 pt-4">
              <Button
                size="lg"
                className="rounded-xl"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart
              </Button>
              <Link href="/memes">
                <Button variant="outline" size="lg" className="rounded-xl">
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Back to List
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Related Memes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <RelatedMemes memes={relatedMemes} />
      </motion.div>
    </motion.div>
  );
}
