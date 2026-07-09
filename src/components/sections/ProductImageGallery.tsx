"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

const IMAGES = [
  { id: 1, label: "제품 정면", color: "bg-brand-green/8" },
  { id: 2, label: "제품 후면", color: "bg-brand-beige" },
  { id: 3, label: "입자 클로즈업", color: "bg-brand-orange/8" },
  { id: 4, label: "패키지 오픈", color: "bg-brand-dark-green/5" },
  { id: 5, label: "급여 모습", color: "bg-brand-green/5" },
];

export default function ProductImageGallery() {
  const [selected, setSelected] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  return (
    <section className="section-spacing bg-white">
      <div className="section-padding max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">
            Gallery
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 leading-[1.15]">
            제품 갤러리
          </h2>
        </motion.div>

        {/* Main Image */}
        <motion.div
          key={selected}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="relative max-w-3xl mx-auto mb-8 group cursor-zoom-in"
          onClick={() => setZoomed(true)}
        >
          <div
            className={`aspect-[4/3] rounded-3xl flex items-center justify-center shadow-xl ${IMAGES[selected].color}`}
          >
            <div className="text-center">
              <div className="w-40 h-52 bg-white/50 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                <span className="text-brand-gray/30 text-sm font-medium">{IMAGES[selected].label}</span>
              </div>
            </div>
          </div>
          <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm rounded-xl p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <ZoomIn className="w-5 h-5 text-brand-dark" />
          </div>

          {/* Nav arrows */}
          <button
            onClick={(e) => { e.stopPropagation(); setSelected((selected - 1 + IMAGES.length) % IMAGES.length); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-lg flex items-center justify-center hover:bg-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-brand-dark" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setSelected((selected + 1) % IMAGES.length); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-lg flex items-center justify-center hover:bg-white transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-brand-dark" />
          </button>
        </motion.div>

        {/* Thumbnails */}
        <div className="flex gap-3 justify-center flex-wrap">
          {IMAGES.map((img, i) => (
            <button
              key={img.id}
              onClick={() => setSelected(i)}
              className={`w-20 h-20 rounded-xl transition-all duration-300 flex items-center justify-center text-xs font-medium ${
                i === selected
                  ? `${img.color} ring-2 ring-brand-green ring-offset-2 scale-105`
                  : `${img.color} hover:scale-105`
              }`}
            >
              {img.label}
            </button>
          ))}
        </div>

        {/* Zoom Modal */}
        <AnimatePresence>
          {zoomed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[200] bg-black/90 flex items-center justify-center p-4"
              onClick={() => setZoomed(false)}
            >
              <button
                onClick={() => setZoomed(false)}
                className="absolute top-6 right-6 text-white/60 hover:text-white text-sm font-medium"
              >
                닫기
              </button>
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                className={`max-w-4xl w-full aspect-[4/3] rounded-3xl flex items-center justify-center ${IMAGES[selected].color}`}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="text-center">
                  <div className="w-56 h-72 bg-white/40 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                    <span className="text-brand-dark/20 text-lg font-medium">{IMAGES[selected].label}</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
