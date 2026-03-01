"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";

export default function OurStoryPage() {
  return (
    <section className="min-h-screen bg-[#234895] px-6 md:px-12 py-28">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-bold tracking-tighter text-[#b6e96b] mb-20"
        >
          OUR STORY
        </motion.h1>

        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-14 items-center mb-28">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-6 text-zinc-200 text-lg leading-relaxed"
          >
            <p>
              Semua Berawal dari satu cup kopi... yang bikin kamu balik lagi,
              dan lagi. Di BRU, setiap cup nya selalu menghasilkan cerita baru,
            </p>

            <p>
              Kita lihat orang-orang yang setiap hari nya ke BRU itu datang
              dengan selera dan mood yang berbeda - beda. Dan. kita juga selalu
              siap dalam menyajikan menu jutama kita yang bisa ngertiin selera
              dan mood kalian.
            </p>

            <p>
              BRU is not just a café. It’s a place to pause, connect, and enjoy
              coffee the way it’s meant to be enjoyed.
            </p>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl overflow-hidden shadow-2xl"
          >
            <Image
              src="/images/our-story.jpg"
              alt="Our Story"
              width={800}
              height={600}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Values Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-28">
          {[
            {
              title: "Quality First",
              desc: "We focus on beans, roasting, and brewing with no compromise.",
            },
            {
              title: "Consistency",
              desc: "Every cup should taste as good as the last — every single time.",
            },
            {
              title: "Community",
              desc: "Coffee brings people together. We build spaces that welcome everyone.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-[#1f3f85] rounded-3xl p-8 shadow-xl"
            >
              <h3 className="text-xl font-semibold text-[#b6e96b] mb-4">
                {item.title}
              </h3>
              <p className="text-zinc-200 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Closing */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center text-zinc-300 text-lg max-w-3xl mx-auto mb-20"
        >
          From our bar to your table — BRU is about doing the simple things
          right, every day.
        </motion.p>

        {/* Back */}
        <div className="text-center">
          <Link
            href="/"
            className="text-zinc-300 hover:text-white transition tracking-wide"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
