import { useEffect } from "react";

/**
 * Menandai `html[data-keyboard-open]` saat papan ketik virtual terbuka,
 * sehingga footer di alur dokumen bisa disembunyikan dan tidak menutupi input.
 * Threshold dipertahankan sama dengan `shiroine-web` (>= 150px).
 */
export function useKeyboardFooterGuard() {
  useEffect(() => {
    if (typeof window === "undefined" || !window.visualViewport) return undefined;
    const viewport = window.visualViewport;
    const update = () => {
      const keyboardOpen =
        viewport.height < window.innerHeight - 150 ||
        window.innerHeight - viewport.height > 150;
      document.documentElement.dataset.keyboardOpen = keyboardOpen ? "true" : "false";
    };
    viewport.addEventListener("resize", update);
    viewport.addEventListener("scroll", update);
    update();
    return () => {
      viewport.removeEventListener("resize", update);
      viewport.removeEventListener("scroll", update);
      delete document.documentElement.dataset.keyboardOpen;
    };
  }, []);
}
