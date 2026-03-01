"use client";
import { useRef } from "react";
import { useScroll, useTransform, motion, MotionValue } from "motion/react";

const paragraph =
  "Semua Berawal dari satu cup kopi... yang bikin kamu balik lagi, dan lagi. Di BRU, setiap cup nya selalu menghasilkan cerita baru, Kita lihat orang-orang yang setiap hari nya ke BRU itu datang dengan selera dan mood yang berbeda - beda. Dan. kita juga selalu siap dalam menyajikan menu jutama kita yang bisa ngertiin selera dan mood kalian.";

export default function AboutSection() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 0.9", "end 0.5"],
  });

  const words = paragraph.split(" ");

  return (
    <section
      ref={container}
      className="relative min-h-[50vh] flex flex-wrap content-center items-center justify-center bg-[#234895] text-white py-24 px-6 md:px-24"
    >
      <div className="max-w-4xl flex flex-wrap leading-none gap-x-3 gap-y-1">
        {words.map((word, i) => {
          const start = i / words.length;
          const end = start + 1 / words.length;
          return (
            <Word key={i} progress={scrollYProgress} range={[start, end]}>
              {word}
            </Word>
          );
        })}
      </div>
    </section>
  );
}

const Word = ({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) => {
  const opacity = useTransform(progress, range, [0.1, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className="text-3xl md:text-6xl font-bold tracking-tight transition-colors"
    >
      {children}
    </motion.span>
  );
};
