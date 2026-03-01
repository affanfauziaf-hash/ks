"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Instagram, Twitter, Facebook } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const navLinks = [
  { title: "Our Story", href: "/our-story" },
  { title: "Gallery", href: "/gallery" },
  { title: "Event", href: "/event" },
  { title: "Menu", href: "/menu" },
  { title: "Contact", href: "/contact" },
];

const socialLinks = [
  { icon: Instagram, href: "https://www.instagram.com/bru.as.usual/" },
  { icon: Twitter, href: "#" },
  { icon: Facebook, href: "#" },
];

const menuVars = {
  initial: { scaleY: 0 },
  animate: {
    scaleY: 1,
    transition: { duration: 0.5, ease: [0.12, 0, 0.39, 0] },
  },
  exit: {
    scaleY: 0,
    transition: { delay: 0.5, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
} as any;

const containerVars = {
  initial: { transition: { staggerChildren: 0.09, staggerDirection: -1 } },
  open: {
    transition: {
      delayChildren: 0.3,
      staggerChildren: 0.09,
      staggerDirection: 1,
    },
  },
};

const mobileLinkVars = {
  initial: { y: "30vh" },
  open: {
    y: 0,
    transition: { ease: [0, 0.55, 0.45, 1], duration: 0.7 },
  },
} as any;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-6 py-6 md:px-12 flex justify-between items-center text-white">
      {/* Logo */}
      {/* Logo */}
      <Link
        href="/"
        onClick={() => setOpen(false)}
        className="flex items-center gap-1 cursor-pointer text-[#b6e96b]"
      >
        <div className="text-[2.2rem] md:text-[3.8rem] font-black tracking-tighter uppercase">
          BRU
        </div>
        <div className="flex flex-col text-[7px] uppercase leading-[1.1]">
          <span>Brew</span>
          <span>& Roast</span>
          <span>→ as Usual</span>
        </div>
      </Link>

      {/* Menu Button */}
      <div
        className="cursor-pointer flex items-center gap-2 text-[#b6e96b]"
        onClick={() => setOpen(!open)}
      >
        <span className="uppercase text-sm tracking-widest">
          {open ? "Close" : "Menu"}
        </span>
        {open ? <X size={24} /> : <Menu size={24} />}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            variants={menuVars}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed inset-0 bg-zinc-900 origin-top flex flex-col justify-center items-center z-40"
          >
            <motion.div
              variants={containerVars}
              initial="initial"
              animate="open"
              exit="initial"
              className="flex flex-col items-center gap-6"
            >
              {navLinks.map((link, i) => (
                <motion.div key={i} variants={mobileLinkVars}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-5xl md:text-7xl font-bold uppercase hover:text-gray-400 transition"
                  >
                    {link.title}
                  </Link>
                </motion.div>
              ))}

              {/* Close Button */}
              <button
                onClick={() => setOpen(false)}
                className="absolute top-6 right-6 md:top-10 md:right-12 text-[#b6e96b] flex items-center gap-2 uppercase tracking-widest"
              >
                <span>Close</span>
                <X size={28} />
              </button>
            </motion.div>

            <div className="absolute bottom-12 flex gap-8">
              {socialLinks.map((social, i) => (
                <Link
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gray-400 transition"
                >
                  <social.icon size={24} />
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
