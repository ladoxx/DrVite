"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, MapPin, ExternalLink, ArrowRight, X, ChevronLeft, ChevronRight, Building2, Camera } from "lucide-react";
import { useLocale } from "next-intl";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function ImpactClient({ data }: { data: any }) {
  const locale = useLocale();
  const t = locale === "en" ? EN : KO;
  const { org, shelters, gallery, settings } = data;
  const [lightbox, setLightbox] = useState<{ images: any[]; idx: number } | null>(null);

  const heroTitle = settings?.heroTitle || t.heroTitle;
  const heroSubtitle = settings?.heroSubtitle || t.heroSubtitle;
  const supportMessage = settings?.supportMessage || t.supportMessage;

  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative min-h-[60vh] flex items-center bg-gradient-to-b from-brand-beige/30 via-white to-white overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM3Q0IzNDIiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE4Yy0yLjIgMC00IDEuOC00IDRzMS44IDQgNCA0IDQtMS44IDQtNC0xLjgtNC00LTR6bTAgNmMtMS4xIDAtMi0uOS0yLTJzLjktMiAyLTIgMiAuOSAyIDItLjkgMi0yIDJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
          <div className="section-padding max-w-[1400px] mx-auto w-full pt-24 md:pt-32 pb-16">
            <div className="max-w-3xl mx-auto text-center">
              <motion.span initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.5}} className="inline-flex items-center gap-2 text-brand-green text-sm font-semibold tracking-widest uppercase mb-6">
                <Heart className="w-4 h-4" />{t.sectionTitle}
              </motion.span>
              <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.15,duration:.7}} className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[1.05] tracking-tight text-brand-dark mb-8">
                {heroTitle}
              </motion.h1>
              <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.3,duration:.7}} className="text-lg md:text-xl text-brand-gray max-w-xl mx-auto leading-relaxed">
                {heroSubtitle}
              </motion.p>
            </div>
          </div>
        </section>

        {/* Welfare Organization */}
        {org && (
          <section className="section-spacing bg-white">
            <div className="section-padding max-w-[1000px] mx-auto">
              <motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.7}} className="bg-brand-beige/30 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-white shadow-lg flex items-center justify-center flex-shrink-0">
                  {org.logo ? <img src={org.logo} alt={org.name} className="w-16 h-16 object-contain" /> : <Building2 className="w-12 h-12 text-brand-green/30" />}
                </div>
                <div className="text-center md:text-left flex-1">
                  <span className="text-brand-orange text-xs font-semibold tracking-widest uppercase">{t.welfareOrg}</span>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-brand-dark mt-2 mb-3">{org.name}</h2>
                  <p className="text-brand-gray leading-relaxed text-sm md:text-base">{org.description}</p>
                  {org.website && (
                    <a href={org.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-4 text-brand-green hover:text-brand-dark-green font-semibold text-sm transition-colors group">
                      {t.visitWebsite} <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </a>
                  )}
                </div>
              </motion.div>
            </div>
          </section>
        )}

        {/* Shelters */}
        {shelters && shelters.length > 0 && (
          <section className="section-spacing bg-brand-beige">
            <div className="section-padding max-w-[1400px] mx-auto">
              <motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.7}} className="text-center mb-16">
                <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">{t.shelters}</span>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 leading-[1.15]">{t.sheltersTitle}</h2>
              </motion.div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {shelters.map((shelter: any, i: number) => (
                  <motion.div key={shelter.id} initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5,delay:i*.1}} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                    <div className="aspect-[16/10] bg-gradient-to-br from-brand-beige to-brand-green/5 flex items-center justify-center relative overflow-hidden">
                      {shelter.coverImage ? <img src={shelter.coverImage} alt={shelter.name} className="w-full h-full object-cover" /> : <Heart className="w-12 h-12 text-brand-green/15 group-hover:scale-110 transition-transform duration-500" />}
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-brand-dark mb-2">{shelter.name}</h3>
                      <div className="flex items-center gap-1.5 text-sm text-brand-gray mb-3"><MapPin className="w-4 h-4" />{shelter.location}</div>
                      <p className="text-sm text-brand-gray leading-relaxed mb-4">{shelter.description}</p>
                      {shelter.images?.length > 0 && (
                        <button onClick={() => setLightbox({ images: shelter.images, idx: 0 })} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-green hover:text-brand-dark-green transition-colors group/btn">
                          <Camera className="w-4 h-4" />{t.viewGallery} <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Gallery */}
        {gallery && gallery.length > 0 && (
          <section className="section-spacing bg-white">
            <div className="section-padding max-w-[1400px] mx-auto">
              <motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.7}} className="text-center mb-16">
                <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">{t.gallery}</span>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 leading-[1.15]">{t.galleryTitle}</h2>
              </motion.div>
              <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
                {gallery.map((img: any, i: number) => (
                  <motion.div key={img.id} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.4,delay:i*.05}} className="break-inside-avoid cursor-pointer group" onClick={() => setLightbox({ images: gallery, idx: i })}>
                    <div className="rounded-2xl overflow-hidden bg-brand-beige/30 relative">
                      {img.url ? (
                        <img src={img.url} alt={img.caption} className="w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      ) : (
                        <div className="aspect-[4/5] flex items-center justify-center"><Camera className="w-8 h-8 text-brand-gray/20" /></div>
                      )}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-end p-3">
                        {img.caption && <span className="text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">{img.caption}</span>}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Support Message */}
        <section className="section-spacing bg-brand-beige">
          <div className="section-padding max-w-[800px] mx-auto text-center">
            <motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.7}} className="bg-white rounded-3xl p-10 md:p-14 shadow-sm">
              <Heart className="w-12 h-12 text-brand-green mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark mb-6">{t.supportTitle}</h2>
              <p className="text-lg text-brand-gray leading-relaxed">{supportMessage}</p>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[200] bg-black/95 flex flex-col" onClick={() => setLightbox(null)}>
            <div className="flex items-center justify-between px-4 py-3 text-white/60"><span className="text-sm">{lightbox.idx + 1} / {lightbox.images.length}</span><button onClick={() => setLightbox(null)} className="p-2 hover:text-white"><X className="w-6 h-6" /></button></div>
            <div className="flex-1 flex items-center justify-center p-4">
              {lightbox.images[lightbox.idx]?.url ? (
                <img src={lightbox.images[lightbox.idx].url} alt={lightbox.images[lightbox.idx].caption} className="max-w-full max-h-[80vh] object-contain rounded-2xl" />
              ) : (
                <div className="w-96 h-64 bg-brand-beige/20 rounded-2xl flex items-center justify-center"><Camera className="w-16 h-16 text-white/10" /></div>
              )}
            </div>
            {lightbox.idx > 0 && <button onClick={() => setLightbox({...lightbox, idx: lightbox.idx - 1})} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center"><ChevronLeft className="w-6 h-6 text-white" /></button>}
            {lightbox.idx < lightbox.images.length - 1 && <button onClick={() => setLightbox({...lightbox, idx: lightbox.idx + 1})} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center"><ChevronRight className="w-6 h-6 text-white" /></button>}
            {lightbox.images[lightbox.idx]?.caption && <div className="text-center py-4 text-white/50 text-sm">{lightbox.images[lightbox.idx].caption}</div>}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

const KO = {
  sectionTitle: "Our Impact", heroTitle: "Our Impact", heroSubtitle: "건강한 사료로 반려견의 삶을 변화시킵니다",
  welfareOrg: "동물 복지 단체", visitWebsite: "웹사이트 방문",
  shelters: "Shelters", sheltersTitle: "Dr.Vite과 함께하는 보호소들", viewGallery: "갤러리 보기",
  gallery: "Gallery", galleryTitle: "현장 사진",
  supportTitle: "우리의 약속", supportMessage: "Dr.Vite 수익의 일부는 유기견 보호소와 동물 복지 단체에 기부됩니다.",
};

const EN = {
  sectionTitle: "Our Impact", heroTitle: "Our Impact", heroSubtitle: "Transforming dogs' lives through healthy nutrition",
  welfareOrg: "Animal Welfare Organization", visitWebsite: "Visit Website",
  shelters: "Shelters", sheltersTitle: "Shelters Using Dr.Vite", viewGallery: "View Gallery",
  gallery: "Gallery", galleryTitle: "Photos from the Field",
  supportTitle: "Our Promise", supportMessage: "A portion of Dr.Vite's revenue supports dog shelters and animal welfare organizations.",
};
