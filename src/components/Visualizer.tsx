"use client";

import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import { getAnalyser } from "@/lib/audioGraph";

const BARS = 48;

interface VisualizerProps {
  audioRef: RefObject<HTMLAudioElement | null>;
  color: string; // "r, g, b"
}

/** Frequency bars drawn from the live audio with the Web Audio AnalyserNode. */
export function Visualizer({ audioRef, color }: VisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const audio = audioRef.current;
    if (!canvas || !audio) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = canvas.getContext("2d");
    const analyser = getAnalyser(audio);
    if (!context || !analyser) return;

    const data = new Uint8Array(analyser.frequencyBinCount);
    const usable = Math.floor(data.length * 0.75); // the highest bins are almost always quiet
    let frame = 0;

    const draw = () => {
      analyser.getByteFrequencyData(data);
      const { width, height } = canvas;
      context.clearRect(0, 0, width, height);
      const gap = 4;
      const barWidth = (width - gap * (BARS - 1)) / BARS;
      context.fillStyle = `rgba(${color}, 0.9)`;
      for (let i = 0; i < BARS; i++) {
        const value = data[Math.floor((i / BARS) * usable)] / 255;
        const barHeight = Math.max(4, value * height);
        context.fillRect(i * (barWidth + gap), height - barHeight, barWidth, barHeight);
      }
      frame = requestAnimationFrame(draw);
    };
    draw();

    return () => cancelAnimationFrame(frame);
  }, [audioRef, color]);

  return <canvas ref={canvasRef} width={600} height={120} aria-hidden className="h-20 w-full motion-reduce:hidden" />;
}