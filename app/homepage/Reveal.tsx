"use client";
import React, { useEffect, useRef } from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Delay in ms before the element fades in once visible. */
  delay?: number;
  /**
   * Animate on page load with pure CSS instead of on scroll. Use for above-the-fold content
   * so it paints with the first frame (no wait for hydration) and doesn't delay LCP.
   */
  onLoad?: boolean;
}

// One observer shared by every Reveal on the page, instead of one per instance.
let sharedObserver: IntersectionObserver | null = null;
const getObserver = () => {
  if (sharedObserver) return sharedObserver;
  sharedObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        sharedObserver?.unobserve(entry.target);
      }
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );
  return sharedObserver;
};

/**
 * Fades and lifts its children into view the first time they scroll on screen.
 * Toggles a class on the DOM node directly, so revealing never re-renders the children.
 * Content is only hidden once JS has marked the page (`html[data-motion]`), so it stays visible without JS.
 */
const Reveal: React.FC<RevealProps> = ({ children, className = "", delay = 0, onLoad = false }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || onLoad) return;
    const observer = getObserver();
    observer.observe(el);
    return () => observer.unobserve(el);
  }, [onLoad]);

  const style = delay
    ? ({ [onLoad ? "animationDelay" : "transitionDelay"]: `${delay}ms` } as React.CSSProperties)
    : undefined;

  return (
    <div ref={ref} className={`${onLoad ? "reveal-load" : "reveal"} ${className}`} style={style}>
      {children}
    </div>
  );
};

export default Reveal;
