import { motion } from "framer-motion";
import { Aperture, HeartHandshake, Sparkles } from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const valueCards = [
  {
    icon: HeartHandshake,
    label: "真实情绪",
    traditional: "不靠固定动作模板",
    zehuai: "通过沟通与引导，让情绪自然发生",
  },
  {
    icon: Aperture,
    label: "电影光影",
    traditional: "不追求千篇一律的平光",
    zehuai: "用光影层次和场景氛围完成叙事",
  },
  {
    icon: Sparkles,
    label: "一人一面",
    traditional: "不复制热门样片",
    zehuai: "从气质、服装到色调进行个性化策划",
  },
];

const toneKeywords = ["温柔文艺", "克制高级", "自然通透", "电影质感"];

export default function BrandStory() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="brand" className="section-padding relative overflow-hidden bg-[#f3eee5] text-ink-950">
      <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-gold-300/25 blur-3xl" />
      <div ref={ref} className="container relative mx-auto">
        <div className="grid items-start gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="lg:sticky lg:top-32"
          >
            <p className="section-kicker text-gold-600">Brand Philosophy</p>
            <h2 className="mt-5 font-serif text-[clamp(2.5rem,5vw,4.7rem)] leading-[1.08] tracking-[-0.03em] text-ink-950">
              怀瑾握瑜
              <br />
              一人一面
            </h2>
            <p className="mt-7 max-w-lg text-base leading-8 text-ink-600">
              「泽怀」取意于内在美好。我们希望每一组作品不只好看，也能留下你当时的状态、情绪和故事。
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {toneKeywords.map((keyword) => (
                <span
                  key={keyword}
                  className="rounded-full border border-ink-950/10 bg-white/65 px-4 py-2 text-sm text-ink-700 shadow-sm"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </motion.div>

          <div>
            <motion.blockquote
              initial={{ opacity: 0, y: 24 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="rounded-[2rem] border border-ink-950/10 bg-white/70 p-7 shadow-[0_30px_70px_rgba(48,35,18,0.10)] backdrop-blur md:p-10"
            >
              <p className="font-serif text-2xl leading-relaxed text-ink-900 md:text-3xl">
                “不是把每个人拍成同一种样子，而是找到最适合你的那束光。”
              </p>
              <p className="mt-5 text-sm leading-7 text-ink-500">
                从前期风格沟通、服装与场景建议，到拍摄现场的情绪引导，再到后期色彩统一，形成完整的影像体验。
              </p>
            </motion.blockquote>

            <div className="mt-6 grid gap-4">
              {valueCards.map((card, index) => {
                const Icon = card.icon;
                return (
                  <motion.article
                    key={card.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isVisible ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.55, delay: 0.22 + index * 0.1 }}
                    className="group grid gap-5 rounded-2xl border border-ink-950/10 bg-white/55 p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-[0_20px_45px_rgba(48,35,18,0.08)] sm:grid-cols-[auto_1fr]"
                  >
                    <div className="grid h-12 w-12 place-items-center rounded-full bg-ink-950 text-gold-300">
                      <Icon size={21} />
                    </div>
                    <div>
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                        <h3 className="font-serif text-xl text-ink-950">{card.label}</h3>
                        <span className="text-xs tracking-wide text-ink-400">{card.traditional}</span>
                      </div>
                      <p className="mt-2 text-sm leading-7 text-ink-600">{card.zehuai}</p>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
