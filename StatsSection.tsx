"use client";
import { useRef } from "react";
import CountUp from "react-countup";
import { useInView } from "motion/react";

const stats = [
  { label: "Origins", value: 12 },
  { label: "Awards", value: 45 },
  { label: "Cafes", value: 8 },
  { label: "Years", value: 32 },
];

export default function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="bg-[#234895] text-white py-32 px-6">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-12">
        {stats.map((stat, i) => (
          <div key={i} className="flex-1 text-center min-w-[200px]">
            <div className="text-7xl md:text-9xl font-bold tracking-tighter block mb-4">
              {inView ? (
                <CountUp end={stat.value} duration={2.5} separator="," />
              ) : (
                "0"
              )}
            </div>
            <div className="text-sm uppercase tracking-widest text-[#b6e96b]">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
