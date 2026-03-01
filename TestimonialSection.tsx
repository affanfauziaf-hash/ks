"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    text: "The most exquisite coffee I have ever tasted.",
    author: "James Hoffman",
  },
  {
    text: "BRU has redefined the morning ritual for me.",
    author: "Design Weekly",
  },
  { text: "A sensory experience unlike any other.", author: "Coffee Monthly" },
];

export default function TestimonialSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="h-screen bg-[#ffffff] text-black flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10 pointer-events-none">
        <Quote size={400} />
      </div>

      <div className="relative z-10 w-full max-w-4xl px-6 text-center h-[300px] flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -50, filter: "blur(10px)" }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-3xl md:text-5xl font-light italic leading-tight mb-8">
              "{testimonials[index].text}"
            </p>
            <div className="text-sm font-bold tracking-widest uppercase text-zinc-500">
              — {testimonials[index].author}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-12 flex gap-4">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-12 h-1 rounded-full transition-colors ${i === index ? "bg-white" : "bg-zinc-800"}`}
          />
        ))}
      </div>
    </section>
  );
}
