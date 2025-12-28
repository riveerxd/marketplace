"use client";

import { motion } from "framer-motion";
import { CreditCard, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";

export function OrderSummary() {
  const { items, getTotalPrice, getTotalItems, clearCart } = useCart();

  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  const handleCheckout = () => {
    toast.success("Order placed successfully! (Demo)");
    clearCart();
  };

  const handleClearCart = () => {
    clearCart();
    toast.info("Cart cleared");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 h-fit sticky top-24"
    >
      <h2 className="text-xl font-bold mb-4">Order Summary</h2>

      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Items ({totalItems})</span>
          <span>{formatPrice(totalPrice)}</span>
        </div>

        <Separator />

        <div className="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span>{formatPrice(totalPrice)}</span>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <Button
          size="lg"
          className="w-full rounded-xl"
          onClick={handleCheckout}
          disabled={items.length === 0}
        >
          <CreditCard className="mr-2 h-5 w-5" />
          Checkout
        </Button>

        {items.length > 0 && (
          <Button
            variant="outline"
            size="lg"
            className="w-full rounded-xl text-destructive hover:text-destructive"
            onClick={handleClearCart}
          >
            <Trash2 className="mr-2 h-5 w-5" />
            Clear Cart
          </Button>
        )}
      </div>
    </motion.div>
  );
}
