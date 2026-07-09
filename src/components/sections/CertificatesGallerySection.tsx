"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  Award,
  Calendar,
  Building2,
  Tag,
  RotateCcw,
} from "lucide-react";

const CATEGORIES = ["전체", "식품 안전", "품질 경영", "비건 인증", "친환경", "수출 인증"] as const;

interface Certificate {
  id: number;
  title: string;
  issuer: string;
  issueDate: string;
  category: string;
  description: string;
  image: string;
  color: string;
}

const CERTIFICATES: Certificate[] = [
  {
    id: 1,
    title: "HACCP 인증서",
    issuer: "한국식품안전관리인증원",
    issueDate: "2024.03.15",
    category: "식품 안전",
    description:
      "사료 제조 전 과정에 대한 위해요소 중점 관리 기준(HACCP) 인증. 원료 입고부터 완제품 출하까지 모든 공정이 국제 기준에 부합함을 인증합니다.",
    image: "HACCP",
    color: "from-emerald-500 to-teal-600",
  },
  {
    id: 2,
    title: "ISO 22000:2018",
    issuer: "국제표준화기구 (ISO)",
    issueDate: "2024.01.20",
    category: "식품 안전",
    description:
      "식품 안전 경영 시스템 국제 표준 인증. 원료 공급망부터 소비자까지 전 단계의 식품 안전 위험을 체계적으로 관리합니다.",
    image: "ISO 22000",
    color: "from-blue-500 to-indigo-600",
  },
  {
    id: 3,
    title: "Vegan Certified",
    issuer: "비건 소사이어티 (Vegan Society)",
    issueDate: "2024.06.01",
    category: "비건 인증",
    description:
      "제품 전 과정에서 동물성 원료 및 동물 실험이 전혀 사용되지 않았음을 공식 인증하는 국제 비건 마크입니다.",
    image: "Vegan",
    color: "from-green-500 to-lime-600",
  },
  {
    id: 4,
    title: "Non-GMO Project Verified",
    issuer: "Non-GMO Project",
    issueDate: "2024.04.10",
    category: "친환경",
    description:
      "유전자 변형 생물체(GMO)가 일절 포함되지 않았음을 검증하는 북미 최대 Non-GMO 인증입니다.",
    image: "Non-GMO",
    color: "from-amber-500 to-orange-600",
  },
  {
    id: 5,
    title: "ISO 9001:2015",
    issuer: "국제표준화기구 (ISO)",
    issueDate: "2024.02.28",
    category: "품질 경영",
    description:
      "품질 경영 시스템 국제 표준 인증. 고객 만족과 지속적 개선을 위한 프로세스가 체계적으로 운영됨을 보증합니다.",
    image: "ISO 9001",
    color: "from-violet-500 to-purple-600",
  },
  {
    id: 6,
    title: "USDA Organic",
    issuer: "미국 농무부 (USDA)",
    issueDate: "2024.05.12",
    category: "친환경",
    description:
      "미국 농무부 유기농 인증. 합성 비료, 농약, 유전자 변형 없이 재배된 유기농 원료 사용을 인증합니다.",
    image: "USDA Organic",
    color: "from-lime-500 to-green-600",
  },
  {
    id: 7,
    title: "한국 비건 인증",
    issuer: "한국비건인증원",
    issueDate: "2024.07.01",
    category: "비건 인증",
    description:
      "국내 비건 인증 기관이 발급한 공식 인증서. 원료부터 제조, 포장까지 모든 과정에서 동물성 성분이 배제되었음을 인증합니다.",
    image: "K-Vegan",
    color: "from-rose-500 to-pink-600",
  },
  {
    id: 8,
    title: "GMP 우수 제조 인증",
    issuer: "식품의약품안전처",
    issueDate: "2024.03.01",
    category: "품질 경영",
    description:
      "우수 제조 관리 기준(GMP) 인증. 일관된 품질의 제품을 생산할 수 있는 제조 환경과 관리 체계를 갖추었음을 인증합니다.",
    image: "GMP",
    color: "from-cyan-500 to-blue-600",
  },
  {
    id: 9,
    title: "유럽 연합 유기농 인증",
    issuer: "EU Organic (Euro-leaf)",
    issueDate: "2024.08.20",
    category: "수출 인증",
    description:
      "유럽 연합 유기농 인증 마크. EU 유기농 규정(EC 834/2007)을 충족하여 유럽 시장 수출이 가능함을 인증합니다.",
    image: "EU Organic",
    color: "from-teal-500 to-emerald-600",
  },
  {
    id: 10,
    title: "FSSC 22000",
    issuer: "Foundation FSSC",
    issueDate: "2024.04.25",
    category: "식품 안전",
    description:
      "GFSI(세계 식품 안전 이니셔티브)가 승인한 최상위 식품 안전 인증. ISO 22000에 추가적인 기술 요구사항을 포함한 글로벌 스탠다드입니다.",
    image: "FSSC",
    color: "from-slate-500 to-gray-600",
  },
  {
    id: 11,
    title: "Cruelty Free 인증",
    issuer: "Leaping Bunny",
    issueDate: "2024.06.15",
    category: "비건 인증",
    description:
      "제품 개발 전 과정에서 동물 실험이 없었음을 보증하는 국제 Cruelty Free 인증입니다.",
    image: "Cruelty Free",
    color: "from-pink-500 to-rose-600",
  },
  {
    id: 12,
    title: "탄소 발자국 인증",
    issuer: "한국환경산업기술원",
    issueDate: "2024.09.01",
    category: "친환경",
    description:
      "제품의 전 생애 주기(원료 채취-제조-유통-폐기) 동안 발생하는 탄소 배출량을 공식 인증합니다. 네이처독은 동급 육류 사료 대비 87% 적은 탄소를 배출합니다.",
    image: "Carbon",
    color: "from-orange-500 to-red-600",
  },
];

export default function CertificatesGallerySection() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("전체");
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);

  const filtered = useMemo(() => {
    return CERTIFICATES.filter((cert) => {
      const matchCategory = activeCategory === "전체" || cert.category === activeCategory;
      const matchSearch =
        cert.title.toLowerCase().includes(search.toLowerCase()) ||
        cert.issuer.toLowerCase().includes(search.toLowerCase()) ||
        cert.description.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [search, activeCategory]);

  const selectedIndex = selectedCert ? filtered.indexOf(selectedCert) : -1;

  function goToPrev() {
    if (selectedIndex > 0) {
      setSelectedCert(filtered[selectedIndex - 1]);
      setZoomLevel(1);
    }
  }

  function goToNext() {
    if (selectedIndex < filtered.length - 1) {
      setSelectedCert(filtered[selectedIndex + 1]);
      setZoomLevel(1);
    }
  }

  function closeLightbox() {
    setSelectedCert(null);
    setZoomLevel(1);
  }

  return (
    <section className="section-spacing bg-brand-beige">
      <div className="section-padding max-w-[1400px] mx-auto">
        {/* Search & Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto mb-12 md:mb-16 space-y-4"
        >
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-gray/40" />
            <input
              type="text"
              placeholder="인증서명, 발급기관 검색..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl text-sm md:text-base text-brand-dark placeholder:text-brand-gray/40 border border-brand-beige focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 outline-none transition-all"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-gray/40 hover:text-brand-gray"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category filter */}
          <div className="flex gap-2 flex-wrap justify-center">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-brand-green text-white shadow-md shadow-brand-green/20"
                    : "bg-white text-brand-gray hover:text-brand-dark hover:bg-brand-beige/50"
                }`}
              >
                {cat}
              </button>
            ))}
            {(search || activeCategory !== "전체") && (
              <button
                onClick={() => { setSearch(""); setActiveCategory("전체"); }}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium text-brand-orange bg-brand-orange/5 hover:bg-brand-orange/10 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                초기화
              </button>
            )}
          </div>

          <p className="text-center text-sm text-brand-gray">
            {filtered.length}개의 인증서
          </p>
        </motion.div>

        {/* Gallery Grid */}
        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <Award className="w-16 h-16 text-brand-gray/20 mx-auto mb-4" />
            <p className="text-lg text-brand-gray">검색 결과가 없습니다</p>
          </motion.div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {filtered.map((cert, i) => (
              <motion.button
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: (i % 8) * 0.05 }}
                onClick={() => setSelectedCert(cert)}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 text-left"
              >
                {/* Certificate image placeholder */}
                <div
                  className={`aspect-[4/3] bg-gradient-to-br ${cert.color} flex items-center justify-center relative overflow-hidden`}
                >
                  <Award className="w-16 h-16 text-white/30 group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500 flex items-center justify-center">
                    <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 scale-50 group-hover:scale-100" />
                  </div>
                </div>

                <div className="p-4 md:p-5">
                  <h3 className="text-base md:text-lg font-bold text-brand-dark mb-1 group-hover:text-brand-green transition-colors">
                    {cert.title}
                  </h3>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-brand-beige text-brand-gray font-medium">
                      {cert.category}
                    </span>
                  </div>
                  <div className="space-y-1 text-xs text-brand-gray">
                    <div className="flex items-center gap-1.5">
                      <Building2 className="w-3 h-3" />
                      {cert.issuer}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3 h-3" />
                      {cert.issueDate}
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 flex flex-col"
          >
            {/* Top bar */}
            <div className="flex items-center justify-between px-4 md:px-6 py-3 text-white/70">
              <span className="text-sm font-medium">
                {selectedIndex + 1} / {filtered.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setZoomLevel(Math.min(zoomLevel + 0.5, 3))}
                  className="p-2 hover:text-white transition-colors"
                  title="확대"
                >
                  <ZoomIn className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setZoomLevel(Math.max(zoomLevel - 0.5, 0.5))}
                  className="p-2 hover:text-white transition-colors"
                  title="축소"
                >
                  <ZoomOut className="w-5 h-5" />
                </button>
                <button
                  onClick={closeLightbox}
                  className="p-2 hover:text-white transition-colors ml-2"
                  title="닫기"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Main image area */}
            <div className="flex-1 flex items-center justify-center relative overflow-hidden p-4 md:p-8">
              <motion.div
                key={selectedCert.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                style={{ transform: `scale(${zoomLevel})` }}
                className={`w-full max-w-2xl aspect-[4/3] bg-gradient-to-br ${selectedCert.color} rounded-2xl flex items-center justify-center shadow-2xl`}
              >
                <Award className="w-24 h-24 md:w-32 md:h-32 text-white/20" />
              </motion.div>

              {/* Nav arrows */}
              {selectedIndex > 0 && (
                <button
                  onClick={goToPrev}
                  className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-6 h-6 text-white" />
                </button>
              )}
              {selectedIndex < filtered.length - 1 && (
                <button
                  onClick={goToNext}
                  className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-6 h-6 text-white" />
                </button>
              )}
            </div>

            {/* Bottom info bar */}
            <motion.div
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              className="bg-white/10 backdrop-blur-xl border-t border-white/10 px-4 md:px-8 py-4 md:py-5"
            >
              <div className="max-w-3xl mx-auto">
                <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
                  <h3 className="text-xl md:text-2xl font-extrabold text-white">
                    {selectedCert.title}
                  </h3>
                  <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-white/70 font-medium flex-shrink-0">
                    {selectedCert.category}
                  </span>
                </div>
                <p className="text-sm text-white/60 leading-relaxed mb-3">
                  {selectedCert.description}
                </p>
                <div className="flex flex-wrap gap-4 text-xs text-white/50">
                  <span className="flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" />
                    {selectedCert.issuer}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    발급일: {selectedCert.issueDate}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5" />
                    {selectedCert.category}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export { CERTIFICATES };
