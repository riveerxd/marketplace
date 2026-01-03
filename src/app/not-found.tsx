"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, Frown } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="glass-card p-12 max-w-md mx-auto">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
          >
            <Frown className="h-24 w-24 mx-auto text-muted-foreground mb-6" />
          </motion.div>

          <h1 className="text-6xl font-bold mb-4">404</h1>
          <h2 className="text-xl font-semibold mb-2">Page Not Found</h2>
          <p className="text-muted-foreground mb-8">
            Oops! This meme seems to have escaped. The page you&apos;re looking
            for doesn&apos;t exist.
          </p>

          <Link href="/dashboard">
            <Button size="lg" className="rounded-xl">
              <Home className="mr-2 h-5 w-5" />
              Go Home
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
