"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import type { Settings } from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Slider = dynamic(() => import("react-slick"), { ssr: false });

const items = [
  { src: "/images/menu1.jpg", alt: "Menu 1" },
  { src: "/images/menu2.jpg", alt: "Menu 2" },
  { src: "/images/menu3.jpg", alt: "Menu 3" },
  { src: "/images/menu4.jpg", alt: "Menu 4" },
  { src: "/images/menu5.jpg", alt: "Menu 5" },
  { src: "/images/menu6.jpg", alt: "Menu 6" },
];

export default function BentoSection() {
  const [activeImg, setActiveImg] = useState<string | null>(null);

  const settings: Settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    adaptiveHeight: true,
  };

  return (
    <section className="bg-[#234895] py-12 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <Slider {...settings}>
          {items.map((item, i) => (
            <div key={i} className="px-3">
              <div
                onClick={() => setActiveImg(item.src)}
                className="rounded-3xl overflow-hidden shadow-xl cursor-zoom-in hover:scale-[1.02] transition-transform"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={1200}
                  height={1800}
                  priority={i === 0}
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          ))}
        </Slider>

        {/* LIGHTBOX */}
        {activeImg && (
          <div
            onClick={() => setActiveImg(null)}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6 cursor-zoom-out"
          >
            <div className="max-w-4xl w-full">
              <Image
                src={activeImg}
                alt="Zoomed"
                width={1600}
                height={2400}
                className="w-full h-auto object-contain rounded-xl shadow-2xl"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
