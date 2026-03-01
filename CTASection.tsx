"use client";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";

const events = [
  {
    title: "Jacoweek Coffe",
    desc: "Learn the craft of beautiful coffee art with our baristas.",
    img: "/events/event1.png",
  },
  {
    title: "Christmas Design",
    desc: "Explore single origin beans with guided brewing sessions.",
    img: "/events/event2.png",
  },
  {
    title: "New Year Bru",
    desc: "Chill evenings with local musicians & fresh brews.",
    img: "/events/event3.png",
  },
];

export default function EventSection() {
  return (
    <section className="bg-[#234895] py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-[#b6e96b] mb-20">
          EVENTS & GALLERY BRU
        </h2>

        {/* Event slider */}
        <div className="flex gap-8 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide mb-24">
          {events.map((event, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="snap-start min-w-[280px] md:min-w-[380px] rounded-3xl overflow-hidden shadow-2xl bg-[#1f3f85] flex flex-col"
            >
              {/* Image */}
              <div className="relative w-full aspect-[4/3] bg-black">
                <Image
                  src={event.img}
                  alt={event.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col gap-4">
                <h3 className="text-xl font-bold text-white">{event.title}</h3>

                <div className="overflow-x-auto whitespace-nowrap scrollbar-hide">
                  <p className="text-zinc-300 text-sm inline-block pr-6">
                    {event.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Big CTA */}
        <div className="flex justify-center">
          <Link href="/event">
            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#b6e96b] text-black px-14 py-5 rounded-full text-xl font-bold tracking-tight shadow-xl hover:shadow-2xl transition-all"
            >
              OPEN EVENT
            </motion.button>
          </Link>
        </div>
      </div>
    </section>
  );
}
