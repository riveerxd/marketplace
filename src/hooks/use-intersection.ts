"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface UseIntersectionOptions {
  threshold?: number;
  rootMargin?: string;
  root?: Element | null;
}

interface UseIntersectionResult {
  ref: (node: Element | null) => void;
  isIntersecting: boolean;
}

export function useIntersection(
  options: UseIntersectionOptions = {}
): UseIntersectionResult {
  const { threshold = 0.1, rootMargin = "100px", root = null } = options;
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [node, setNode] = useState<Element | null>(null);

  const ref = useCallback((newNode: Element | null) => {
    setNode(newNode);
  }, []);

  useEffect(() => {
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      { threshold, rootMargin, root }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [node, threshold, rootMargin, root]);

  return { ref, isIntersecting };
}
