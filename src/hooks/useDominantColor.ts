import { useEffect, useState } from "react";
import { FALLBACK_COLOR, dominantColor } from "@/lib/color";

/** The main color of a cover image as "r, g, b", or a neutral gray until it has loaded. */
export function useDominantColor(src: string | undefined): string {
  const [result, setResult] = useState<{ src: string; color: string } | null>(null);

  useEffect(() => {
    if (!src) return;
    let cancelled = false;
    const image = new window.Image();
    image.onload = () => {
      if (cancelled) return;
      let color = FALLBACK_COLOR;
      try {
        const canvas = document.createElement("canvas");
        canvas.width = 24;
        canvas.height = 24;
        const context = canvas.getContext("2d");
        if (context) {
          context.drawImage(image, 0, 0, 24, 24);
          color = dominantColor(context.getImageData(0, 0, 24, 24).data);
        }
      } catch {
        // A cross-origin image can't be read, so keep the neutral color.
      }
      setResult({ src, color });
    };
    image.src = src;
    return () => {
      cancelled = true;
    };
  }, [src]);

  return result && result.src === src ? result.color : FALLBACK_COLOR;
}