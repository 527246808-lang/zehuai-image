import { useState } from "react";
import { CheckCircle2, Clock3, MapPin, ShieldCheck } from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { socialImages } from "../lib/assets";
import BookingForm from "./BookingForm";
import ContactForm from "./ContactForm";
import SmartImage from "./SmartImage";

const socials = [
  { platform: "小红书", account: "@泽怀影像", desc: "客片、拍摄攻略与调色内容" },
  { platform: "抖音", account: "@泽怀影像", desc: "花絮、前后对比与幕后记录" },
  { platform: "视频号", account: "@泽怀影像", desc: "拍摄幕后与客片短片" },
  { platform: "朋友圈", account: "@泽怀影像", desc: "当日客片与档期预告" },
];

const trustPoints = [
  { icon: Clock3, title: "尽快回复", desc: "提交后由客服确认需求与档期" },
  { icon: ShieldCheck, title: "隐私保护", desc: "联系信息仅用于本次咨询" },
  { icon: CheckCircle2, title: "无强制消费", desc: "先确认方案，再决定是否预约" },
];

export default function ContactSection() {
  const { ref, isVisible } = useScrollAnimation();
  const [activeTab, setActiveTab] = useState<"booking" | "contact">("booking");

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden border-t border-white/10 bg-gradient-to-br from-ink-950 via-ink-900 to-[#2a2118]"
    >
      <div className="pointer-events-none absolute -right-20 top-16 h-72 w-72 rounded-full bg-gold-400/10 blur-3xl" />
      <div
        ref={ref}
        className={`container relative mx-auto transition-all duration-700 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div>
            <p className="section-kicker">Book a Session</p>
            <h2 className="mt-5 font-serif text-[clamp(2.8rem,6vw,5.2rem)] leading-[1.08] tracking-[-0.04em] text-ink-50">
              把想拍的画面
              <br />
              变成一次真实体验
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-ink-300">
              告诉我们你喜欢的风格、人数和期望日期。我们会先提供方向建议，再确认套餐与档期。
            </p>

            <div className="mt-8 flex items-start gap-3 text-sm text-ink-300">
              <MapPin size={18} className="mt-0.5 shrink-0 text-gold-300" />
              杭州 · 棚拍与城市外景均可沟通
            </div>

            <div className="mt-9 grid gap-3">
              {trustPoints.map((point) => {
                const Icon = point.icon;
                return (
                  <div key={point.title} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.045] p-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold-400/12 text-gold-300">
                      <Icon size={18} />
                    </span>
                    <div>
                      <h3 className="text-sm font-medium text-ink-100">{point.title}</h3>
                      <p className="mt-1 text-xs leading-6 text-ink-400">{point.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-[1.8rem] border border-white/10 bg-white/[0.055] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:p-6">
            <div className="grid grid-cols-2 gap-2 rounded-2xl bg-black/20 p-1.5">
              <button
                type="button"
                onClick={() => setActiveTab("booking")}
                className={`rounded-xl py-3 text-sm font-medium transition ${
                  activeTab === "booking" ? "bg-gold-400 text-ink-950 shadow" : "text-ink-300 hover:text-white"
                }`}
              >
                在线预约
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("contact")}
                className={`rounded-xl py-3 text-sm font-medium transition ${
                  activeTab === "contact" ? "bg-gold-400 text-ink-950 shadow" : "text-ink-300 hover:text-white"
                }`}
              >
                在线咨询
              </button>
            </div>
            <div className="mt-5 rounded-2xl border border-white/10 bg-ink-950/65 p-5 sm:p-7">
              {activeTab === "booking" ? <BookingForm /> : <ContactForm />}
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-white/10 pt-10">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-serif text-2xl text-ink-50">更多内容触点</p>
              <p className="mt-2 text-sm text-ink-400">作品更新、拍摄花絮与档期信息会同步在以下平台。</p>
            </div>
            <p className="text-xs tracking-[0.18em] text-gold-300">#泽怀影像 · #杭州写真 · #电影感</p>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-4">
            {socials.map((social, index) => (
              <article
                key={social.platform}
                className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-3 transition hover:-translate-y-1 hover:border-gold-400/30 hover:bg-white/[0.06]"
              >
                <SmartImage
                  src={socialImages[index].url}
                  alt={socialImages[index].alt}
                  className="h-14 w-14 shrink-0 rounded-xl"
                />
                <div className="min-w-0">
                  <h4 className="font-serif text-base text-ink-50">{social.platform}</h4>
                  <p className="mt-0.5 truncate text-[11px] text-gold-300">{social.account}</p>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-5 text-ink-400">{social.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
