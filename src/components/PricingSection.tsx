import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

const singlePackages = [
  { name: "基础款", price: "1,499", features: ["12张精修", "30张底片", "1服1造", "花絮视频"] },
  { name: "标准款", price: "2,499", features: ["18张精修", "50张底片", "2服1造", "4张拍立得", "花絮 + 电影视频原片"], recommended: true },
  { name: "尊享款", price: "3,599", features: ["25张精修", "80张底片", "2服2造", "10张拍立得", "30秒电影视频精修 + 相册"] },
];

const doublePackages = [
  { name: "双人基础款", price: "2,399", features: ["15张精修", "40张底片", "各1服1造", "花絮视频"] },
  { name: "双人标准款", price: "3,599", features: ["24张精修", "70张底片", "各2服1造", "6张拍立得", "花絮 + 电影视频原片"], recommended: true },
  { name: "双人尊享款", price: "5,299", features: ["32张精修", "100张底片", "各2服2造", "12张拍立得", "30秒电影视频精修 + 相册"] },
];

const rules = ["定金300元", "精修加购100元/张，满四赠一", "平板现场选片", "底片全部给出", "定金永久有效"];
const promises = ["一对一专属服务", "无隐形消费", "精修到满意为止", "免费改期一次"];
const bonusServices = ["精修满四赠一", "闺蜜同行各送2张精修", "老客户介绍各送2张精修", "早鸟预售"];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: index * 0.12, duration: 0.5 },
  }),
};

type Package = (typeof singlePackages)[number];

function PricingCard({ pkg, index }: { pkg: Package; index: number }) {
  return (
    <motion.article
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      className={`relative flex flex-col rounded-[1.6rem] border p-6 transition duration-300 md:p-8 ${
        pkg.recommended
          ? "border-gold-500/55 bg-ink-950 text-ink-50 shadow-[0_28px_80px_rgba(34,25,12,0.18)] md:-translate-y-3"
          : "border-ink-950/10 bg-white/72 text-ink-950 shadow-[0_14px_40px_rgba(49,37,19,0.06)] hover:-translate-y-1"
      }`}
    >
      {pkg.recommended && (
        <span className="absolute right-5 top-5 rounded-full bg-gold-400 px-3 py-1 text-[11px] font-semibold tracking-wide text-ink-950">
          人气推荐
        </span>
      )}

      <p className={`text-sm ${pkg.recommended ? "text-gold-300" : "text-gold-600"}`}>Photography Package</p>
      <h3 className="mt-3 font-serif text-2xl">{pkg.name}</h3>
      <p className={`mt-6 font-serif text-5xl tracking-tight ${pkg.recommended ? "text-gold-300" : "text-ink-950"}`}>
        <span className="mr-1 text-lg">¥</span>
        {pkg.price}
      </p>
      <p className={`mt-2 text-xs ${pkg.recommended ? "text-ink-400" : "text-ink-500"}`}>
        最终方案可根据服装、场景与交付内容调整
      </p>

      <ul className="mt-7 flex-1 space-y-3.5">
        {pkg.features.map((feature) => (
          <li
            key={feature}
            className={`flex items-start gap-3 text-sm ${pkg.recommended ? "text-ink-200" : "text-ink-700"}`}
          >
            <span
              className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                pkg.recommended ? "bg-gold-400/15 text-gold-300" : "bg-gold-500/10 text-gold-600"
              }`}
            >
              <Check size={13} />
            </span>
            {feature}
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className={`group mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition ${
          pkg.recommended
            ? "bg-gold-400 text-ink-950 hover:bg-gold-300"
            : "border border-ink-950/15 text-ink-900 hover:border-ink-950/35 hover:bg-ink-950 hover:text-white"
        }`}
      >
        咨询此套餐
        <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
      </a>
    </motion.article>
  );
}

export default function PricingSection() {
  const [tab, setTab] = useState<"single" | "double">("single");
  const packages = tab === "single" ? singlePackages : doublePackages;

  return (
    <section id="pricing" className="section-padding bg-[#f3eee5] text-ink-950">
      <div className="container mx-auto">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-kicker text-gold-600">Service Packages</p>
          <h2 className="mt-4 font-serif text-[clamp(2.5rem,5vw,4.5rem)] tracking-[-0.03em] text-ink-950">
            清晰套餐，透明交付
          </h2>
          <p className="mt-5 text-base leading-8 text-ink-600">
            用明确的交付内容降低选择成本。预约前仍会根据风格、人数与场景进行一对一确认。
          </p>
        </div>

        <div className="mx-auto mt-10 flex w-fit rounded-full border border-ink-950/10 bg-white/70 p-1.5 shadow-sm">
          {(["single", "double"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTab(item)}
              className={`rounded-full px-6 py-2.5 text-sm font-medium transition ${
                tab === item ? "bg-ink-950 text-white shadow" : "text-ink-500 hover:text-ink-950"
              }`}
            >
              {item === "single" ? "单人写真" : "双人写真"}
            </button>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 md:items-stretch">
          {packages.map((pkg, index) => (
            <PricingCard key={pkg.name} pkg={pkg} index={index} />
          ))}
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="rounded-2xl border border-ink-950/10 bg-white/65 p-6 md:p-8">
            <h3 className="font-serif text-xl text-ink-950">预约与交付规则</h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {rules.map((rule) => (
                <div key={rule} className="flex items-center gap-3 text-sm text-ink-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-600" />
                  {rule}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-ink-950 p-6 text-white md:p-8">
            <h3 className="font-serif text-xl">服务承诺</h3>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {promises.map((promise) => (
                <div key={promise} className="rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-center text-xs text-gold-200">
                  {promise}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {bonusServices.map((service) => (
            <span
              key={service}
              className="rounded-full border border-gold-600/20 bg-gold-500/10 px-4 py-2 text-xs text-gold-700"
            >
              {service}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
