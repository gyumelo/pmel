import React from "react";
import { motion } from "framer-motion";
import { Music4, Mic2, Sparkles, PlayCircle, Headphones, Mail, ChevronRight, ArrowUpRight } from "lucide-react";

// NOTE: Cafe24Ohsquare font placeholder
const FontNote = () => (
  <style>{`
    @font-face {
      font-family: 'Cafe24Ohsquare';
      src: local('Cafe24Ohsquare');
      font-weight: 400;
      font-style: normal;
      font-display: swap;
    }
    :root { --pmel-bg: #0A0B0F; --pmel-fg: #EDEEF2; --pmel-muted: #9ba3b4; --pmel-accent: #7C5CFF; --pmel-accent2:#00E6A8; }
    html, body, #root { height: 100%; }
    body { background: var(--pmel-bg); color: var(--pmel-fg); font-family: 'Cafe24Ohsquare', sans-serif; }
  `}</style>
);

const Section = ({ id, children, className = "" }) => (
  <section id={id} className={`max-w-7xl mx-auto px-6 md:px-10 ${className}`}>{children}</section>
);

const GlassCard = ({ children, className = "" }) => (
  <div className={`rounded-2xl p-6 md:p-8 backdrop-blur bg-white/5 border border-white/10 ${className}`}>
    {children}
  </div>
);

const Hero = () => (
  <div className="relative overflow-hidden">
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="pt-28 md:pt-36 pb-20 md:pb-28">
      <Section>
        <div className="flex flex-col items-center text-center gap-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80">
            <Sparkles size={16} /> PMEL • Commercial & Pop Music Studio
          </span>
          <h1 className="text-4xl md:text-6xl leading-tight font-bold">
            브랜드를 노래하게 하는 <br className="hidden md:block"/>
            <span className="bg-gradient-to-r from-[var(--pmel-accent)] to-[var(--pmel-accent2)] bg-clip-text text-transparent">Awwwards‑inspired</span> 웹 경험
          </h1>
          <p className="max-w-2xl text-white/70 md:text-lg">
            프메르(PMEL)의 로고송·광고음악·대중음악 포트폴리오를 한눈에.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="#contact" className="group inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 bg-[var(--pmel-accent)] hover:bg-[var(--pmel-accent)]/90">
              프로젝트 문의하기 <ChevronRight size={18} />
            </a>
            <a href="#work" className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 border border-white/15 hover:border-white/30">
              작업물 보기 <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </Section>
    </motion.div>
  </div>
);

export default function App() {
  return (
    <>
      <FontNote />
      <Hero />
    </>
  );
}
