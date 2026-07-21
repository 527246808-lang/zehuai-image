import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { seasonImages, styleImages } from "../lib/assets";
import SmartImage from "./SmartImage";

const styles = [
  { name: "新中式旗袍", keywords: ["温婉", "大气", "古典韵味"], audience: "喜欢东方美学的女性", gradient: "from-gold-500/20 to-vermilion-500/10" },
  { name: "古风汉服", keywords: ["仙气", "飘逸", "国风"], audience: "喜欢传统文化的女性", gradient: "from-gold-300/15 to-gold-600/10" },
  { name: "清新文艺", keywords: ["自然", "通透", "生活感"], audience: "追求日常美感的女性", gradient: "from-ink-600/30 to-gold-400/10" },
  { name: "情侣写真", keywords: ["互动", "默契", "电影感"], audience: "情侣 / 夫妻", gradient: "from-vermilion-400/15 to-gold-500/10" },
  { name: "闺蜜写真", keywords: ["欢乐", "默契", "共同记忆"], audience: "好友 / 闺蜜", gradient: "from-gold-400/15 to-ink-500/20" },
];

const seasons = [
  { name: "春·采茶风", time: "3—4月", desc: "龙井茶园外景，清新淡雅新中式", tint: "border-emerald-500/25" },
  { name: "夏·清荷风", time: "6—8月", desc: "西湖荷花与室内清凉风，强调通透光影", tint: "border-sky-400/25" },
  { name: "秋·枫叶银杏", time: "10—11月", desc: "暖调光影，营造浓郁电影氛围", tint: "border-orange-400/25" },
  { name: "冬·雪景暖棚", time: "12—2月", desc: "节日氛围与暖调棚拍，雪景限时开放", tint: "border-white/20" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: index * 0.1, duration: 0.55 },
  }),
};

export default function StyleShowcase() {
  return (
    <section id="styles" className="section-padding bg-ink-950">
      <div className="container mx-auto">
        <div className="grid items-end gap-6 md:grid-cols-[1fr_auto]">
          <div>
            <p className="section-kicker">Selected Works</p>
            <h2 className="section-title mt-4">风格与作品</h2>
            <p className="section-desc">
              先看真实画面，再选择适合自己的风格。每一组样片都用于表达氛围方向，而不是复制模板。
            </p>
          </div>
          <a
            href="#contact"
            className="hidden items-center gap-2 text-sm text-gold-300 transition hover:text-gold-200 md:inline-flex"
          >
            获取风格建议
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {styles.map((style, index) => (
            <motion.article
              key={style.name}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className={`group relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-ink-900 ${
                index === 0 ? "sm:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <SmartImage
                src={styleImages[index].url}
                alt={styleImages[index].alt}
                className={`w-full transition duration-700 group-hover:scale-[1.025] ${
                  index === 0 ? "aspect-[16/10] md:aspect-[16/8.2]" : "aspect-[4/3]"
                }`}
                fallbackClassName={`bg-gradient-to-br ${style.gradient}`}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/88 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
                <div className="flex items-end justify-between gap-5">
                  <div>
                    <h3 className="font-serif text-2xl text-white">{style.name}</h3>
                    <p className="mt-2 text-sm text-white/68">适合：{style.audience}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {style.keywords.map((keyword) => (
                        <span
                          key={keyword}
                          className="rounded-full border border-white/15 bg-black/20 px-3 py-1 text-xs text-white/82 backdrop-blur"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur transition group-hover:bg-gold-400 group-hover:text-ink-950">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-20">
          <div className="text-center">
            <p className="section-kicker">Seasonal Collection</p>
            <h3 className="mt-4 font-serif text-3xl text-ink-50 md:text-4xl">四季限定</h3>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-ink-400">
              杭州的季节变化本身就是天然片场。不同月份匹配不同色彩、场景与服装建议。
            </p>
          </div>

          <div className="mt-9 flex gap-4 overflow-x-auto pb-4 lg:grid lg:grid-cols-4 lg:overflow-visible">
            {seasons.map((season, index) => (
              <article
                key={season.name}
                className={`min-w-[270px] overflow-hidden rounded-2xl border bg-white/[0.035] lg:min-w-0 ${season.tint}`}
              >
                <SmartImage
                  src={seasonImages[index].url}
                  alt={seasonImages[index].alt}
                  className="aspect-[4/3] w-full"
                />
                <div className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="font-serif text-xl text-ink-50">{season.name}</h4>
                    <span className="text-xs text-gold-300">{season.time}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-ink-400">{season.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
