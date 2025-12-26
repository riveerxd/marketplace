"use client";

import { ThemeProvider } from "next-themes";
import { ReactNode } from "react";
import { AuthProvider } from "@/context/auth-context";
import { CartProvider } from "@/context/cart-context";
import { MemesProvider } from "@/context/memes-context";
import { Toaster } from "@/components/ui/sonner";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <AuthProvider>
        <CartProvider>
          <MemesProvider>
            {children}
            <Toaster position="bottom-right" />
          </MemesProvider>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
