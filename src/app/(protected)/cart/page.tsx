"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ShoppingBag, ArrowRight } from "lucide-react";
// TODO: add checkout functionality
import { Button } from "@/components/ui/button";
import { CartItem } from "@/components/cart-item";
import { OrderSummary } from "@/components/order-summary";
import { useCart } from "@/context/cart-context";

export default function CartPage() {
  const { items } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Shopping Cart</h1>
        <p className="text-muted-foreground mt-1">
          {items.length === 0
            ? "Your cart is empty"
            : `${items.length} item${items.length > 1 ? "s" : ""} in your cart`}
        </p>
      </div>

      {items.length === 0 ? (
        // Empty Cart State
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-12 text-center"
        >
          <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold mb-2">Your cart is empty</h2>
          <p className="text-muted-foreground mb-6">
            Looks like you haven&apos;t added any memes to your cart yet.
          </p>
          <Link href="/memes">
            <Button size="lg" className="rounded-xl">
              Browse Memes
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </motion.div>
      ) : (
        // Cart with Items
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <CartItem key={item.meme.id} item={item} />
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div>
            <OrderSummary />
          </div>
        </div>
      )}
    </motion.div>
  );
}
