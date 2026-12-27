"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ClientEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal], .reveal"));
    if (!elements.length) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealVisible = () => {
      const limit = window.innerHeight * 0.94;
      for (const el of elements) {
        if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top < limit) {
          el.classList.add("is-visible");
        }
      }
    };

    revealVisible();
    document.documentElement.classList.add("js-reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );

    for (const el of elements) {
      if (!el.classList.contains("is-visible")) {
        observer.observe(el);
      }
    }

    const onScroll = () => {
      revealVisible();
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const safetyTimer = window.setTimeout(() => {
      const limit = window.innerHeight * 1.1;
      for (const el of elements) {
        if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top < limit) {
          el.classList.add("is-visible");
        }
      }
    }, 2200);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(safetyTimer);
    };
  }, [pathname]);

  return null;
}
