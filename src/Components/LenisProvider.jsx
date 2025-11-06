import React, { useEffect } from "react";
import Lenis from "@studio-freight/lenis";

export default function AppLayout({ children }) {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1.1 });
    window.lenisInstance = lenis;
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy?.();
  }, []);
  return <>{children}</>;
}
