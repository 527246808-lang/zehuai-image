import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, MessageCircle, Sparkles } from "lucide-react";
import { heroImages } from "@/lib/assets";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: index * 0.14, duration: 0.7, ease: "easeOut" as const },
  }),
};

const proofPoints = ["东方审美", "电影叙事", "一对一定制"];

export default function HeroSection() {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[760px] items-center overflow-hidden pt-20 md:min-h-screen"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-ink-950 via-ink-900 to-[#2b2016]" />

      {!imgError && (
        <picture>
          <source media="(min-width: 768px)" srcSet={heroImages.desktop.url} />
          <img
            src={heroImages.mobile.url}
            alt={heroImages.mobile.alt}
            loading="eager"
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
            className={`absolute inset-0 h-full w-full object-cover object-center transition duration-1000 ${
              imgLoaded ? "scale-100 opacity-100" : "scale-105 opacity-0"
            }`}
          />
        </picture>
      )}

      <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/84 to-ink-950/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-black/25" />
      <div className="film-grain absolute inset-0 opacity-[0.06]" />

      <div className="pointer-events-none absolute -left-24 top-1/3 h-64 w-64 rounded-full bg-gold-400/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-12 right-8 h-44 w-44 rounded-full border border-gold-300/20 md:right-20" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl text-center md:text-left">
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-gold-300/25 bg-black/20 px-4 py-2 text-xs tracking-[0.18em] text-gold-200 backdrop-blur-md"
          >
            <Sparkles size={14} />
            杭州新中式电影感写真工作室
          </motion.div>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="font-serif text-[clamp(3rem,8vw,6.8rem)] leading-[1.02] tracking-[-0.04em] text-ink-50"
          >
            光影里有情绪
            <span className="mt-2 block text-gradient-gold">画面里有故事</span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mx-auto mt-7 max-w-2xl text-base leading-8 text-ink-200 md:mx-0 md:text-lg"
          >
            不套模板，不制造僵硬姿势。根据你的气质与故事，完成从风格策划、拍摄引导到后期交付的一对一定制。
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-8 flex flex-wrap justify-center gap-2 md:justify-start"
          >
            {proofPoints.map((point) => (
              <span
                key={point}
                className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm text-ink-200 backdrop-blur"
              >
                {point}
              </span>
            ))}
          </motion.div>

          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center md:justify-start"
          >
            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="btn-primary group gap-2 rounded-full"
            >
              预约拍摄
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={() => scrollTo("styles")}
              className="btn-outline gap-2 rounded-full"
            >
              <MessageCircle size={17} />
              浏览真实作品
            </button>
          </motion.div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollTo("brand")}
        className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 text-[10px] uppercase tracking-[0.24em] text-ink-400 transition hover:text-gold-300"
        aria-label="继续浏览"
      >
        Scroll
        <ChevronDown size={18} className="animate-bounce" />
      </button>
    </section>
  );
}
