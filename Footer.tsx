"use client";
import { motion } from "motion/react";

export default function Footer() {
  return (
    <footer className="bg-[#234895] text-white pt-24 pb-12 px-6 md:px-12 border-t border-zinc-900">
      <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-[14vw] leading-none font-extrabold tracking-tighter text-[#b6e96b] select-none scale-y-120"
          >
            BRU
          </motion.h1>
        </div>

        <div className="flex gap-12 text-sm uppercase tracking-widest text-zinc-400">
          <div className="flex flex-col gap-4">
            <span className="text-white font-bold">Socials</span>
            <a
              href="https://www.instagram.com/bru.as.usual/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>

            <a href="#" className="hover:text-white transition-colors">
              Twitter
            </a>
            <a href="#" className="hover:text-white transition-colors">
              LinkedIn
            </a>
          </div>
          <div className="flex flex-col gap-4">
            <span className="text-white font-bold">Legal</span>
            <a href="#" className="hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms
            </a>
          </div>
          <div className="flex flex-col gap-4">
            <span className="text-white font-bold">Contact</span>
            <a
              href="https://www.instagram.com/bru.as.usual/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Whatsapp.bru.brew&roast
            </a>
          </div>
        </div>
      </div>

      <div className="mt-24 flex justify-between items-end text-xs text-[#ffffff] font-mono">
        <span>© 2024 BRU Coffee Inc.</span>
        <span>Made with precision.</span>
      </div>
    </footer>
  );
}
