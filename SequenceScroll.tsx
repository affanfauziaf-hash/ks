"use client";

import React, { useRef, useEffect, useState, useMemo } from "react";
import { useScroll, useTransform, motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

const FRAME_COUNT = 240;

export default function SequenceScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(
    scrollYProgress,
    [0, 1],
    [0, FRAME_COUNT - 1],
  );

  // Text Opacity Transforms
  const opacityTitle = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
  const opacitySlogan1 = useTransform(
    scrollYProgress,
    [0.2, 0.3, 0.4],
    [0, 1, 0],
  );
  const opacitySlogan2 = useTransform(
    scrollYProgress,
    [0.5, 0.6, 0.7],
    [0, 1, 0],
  );
  const opacityCTA = useTransform(scrollYProgress, [0.8, 0.9, 1], [0, 1, 1]);

  useEffect(() => {
    let loaded = 0;
    const imgs: HTMLImageElement[] = [];

    const loadImages = async () => {
      const promises = [];
      for (let i = 1; i <= FRAME_COUNT; i++) {
        const img = new Image();
        const p = new Promise<void>((resolve) => {
          img.onload = () => {
            loaded++;
            setLoadedCount(loaded);
            resolve();
          };
          img.onerror = () => {
            console.error(`Failed to load frame ${i}`);
            resolve(); // Verify resolve to avoid blocking
          };
        });
        // Pad with zeros (001, 002... 240)
        const frameNumber = i.toString().padStart(3, "0");
        img.src = `/sequence/ezgif-frame-${frameNumber}.png`;
        imgs.push(img);
        promises.push(p);
      }

      await Promise.all(promises);
      setImages(imgs);
      setIsLoading(false);
    };

    loadImages();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // --- PERUBAHAN UTAMA DI SINI ---
    // 1. Kita definisikan renderFrame PALING ATAS
    // Supaya saat dipanggil oleh handleResize di bawah, fungsinya sudah ada.
    const renderFrame = (index: number) => {
      const img = images[index];
      if (!img || !ctx) return;

      // Draw Cover Logic
      const w = canvas.width;
      const h = canvas.height;
      const imgW = img.naturalWidth;
      const imgH = img.naturalHeight;

      const scale = Math.max(w / imgW, h / imgH);
      const x = (w - imgW * scale) / 2;
      const y = (h - imgH * scale) / 2;

      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(img, x, y, imgW * scale, imgH * scale);
    };

    // 2. Baru kita definisikan handleResize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // Sekarang aman memanggil renderFrame karena sudah didefinisikan di atas
      renderFrame(Math.round(frameIndex.get() || 0));
    };

    window.addEventListener("resize", handleResize);

    // Panggil handleResize untuk set ukuran awal
    handleResize();

    const unsubscribe = frameIndex.on("change", (latest) => {
      renderFrame(Math.round(latest));
    });

    // Initial render jika gambar sudah ada
    if (images.length > 0) {
      renderFrame(0);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      unsubscribe();
    };
  }, [images, frameIndex]);

  return (
    <div ref={containerRef} className="relative h-[400vh] bg-black">
      {/* Loading Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black text-white"
          >
            <div className="text-4xl font-bold mb-4 font-menu tracking-tighter">
              BRU
            </div>
            <div className="w-64 h-1 bg-zinc-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-white"
                style={{ width: `${(loadedCount / FRAME_COUNT) * 100}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-zinc-500 font-mono">
              {Math.round((loadedCount / FRAME_COUNT) * 100)}%
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="block w-full h-full" />

        {/* Overlays */}
        <div className="absolute inset-0 pointer-events-none flex flex-col justify-center">
          {/* Title */}
          <motion.div
            style={{ opacity: opacityTitle }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="text-center text-[#b6e96b]">
              <h1 className="text-[12vw] leading-none font-black tracking-[-0.05em] scale-y-120">
                BRU
              </h1>

              <p className="text-xl md:text-2xl mt-4 font-light tracking-[0.08em] uppercase">
                brew & roast → as usual
              </p>
            </div>
          </motion.div>

          {/* Slogan 1 */}
          <motion.div
            style={{ opacity: opacitySlogan1 }}
            className="absolute inset-0 flex items-center justify-start px-12 md:px-32"
          >
            <h2 className="text-5xl md:text-7xl font-bold text-[#b6e96b] tracking-tighter max-w-2xl leading-[0.9]">
              brew & <br /> roast <br /> as usual
            </h2>
          </motion.div>

          {/* Slogan 2 */}
          <motion.div
            style={{ opacity: opacitySlogan2 }}
            className="absolute inset-0 flex items-center justify-end px-12 md:px-32"
          >
            <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter text-right max-w-2xl leading-[0.9]">
              Sourced from <br /> the Highlands
            </h2>
          </motion.div>

          {/* CTA */}
          <motion.div
            style={{ opacity: opacityCTA }}
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-auto"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-8 max-w-3xl text-center">
              Experience the Ultimate Brew
            </h2>
            <button className="bg-white text-black px-8 py-4 rounded-full text-lg font-bold tracking-tight hover:scale-105 transition-transform duration-300">
              Order Now
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
