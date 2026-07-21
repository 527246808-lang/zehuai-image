import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "品牌理念", href: "#brand" },
  { label: "作品风格", href: "#styles" },
  { label: "套餐服务", href: "#pricing" },
  { label: "服务流程", href: "#process" },
  { label: "常见问题", href: "#faq" },
];

const SECTION_IDS = NAV_LINKS.map((link) => link.href.slice(1));

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry) setActiveSection(visibleEntry.target.id);
      },
      { threshold: [0.2, 0.45], rootMargin: "-88px 0px -48% 0px" }
    );

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleClick = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-white/10 bg-ink-950/88 shadow-[0_16px_50px_rgba(0,0,0,0.24)] backdrop-blur-xl"
          : "border-transparent bg-gradient-to-b from-black/45 to-transparent"
      }`}
    >
      <div className="container mx-auto flex h-[72px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#hero"
          onClick={(event) => {
            event.preventDefault();
            handleClick("#hero");
          }}
          className="group inline-flex items-center gap-3"
          aria-label="返回首页"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full border border-gold-400/45 bg-gold-400/10 font-serif text-sm text-gold-300 transition-colors group-hover:bg-gold-400/20">
            泽
          </span>
          <span>
            <span className="block font-serif text-lg tracking-[0.18em] text-ink-50">泽怀影像</span>
            <span className="hidden text-[10px] uppercase tracking-[0.28em] text-ink-400 sm:block">
              Zehuai Studio
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => {
                  event.preventDefault();
                  handleClick(link.href);
                }}
                className={`relative py-2 text-sm transition-colors ${
                  isActive ? "text-gold-300" : "text-ink-200 hover:text-ink-50"
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-gold-400 transition-transform ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              handleClick("#contact");
            }}
            className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-5 py-2.5 text-sm font-medium text-ink-950 transition hover:-translate-y-0.5 hover:bg-gold-300"
          >
            预约咨询
            <ArrowUpRight size={15} />
          </a>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-ink-100 transition hover:border-gold-400/40 hover:text-gold-300 lg:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "关闭菜单" : "打开菜单"}
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      <div
        className={`overflow-hidden border-t border-white/10 bg-ink-950/97 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          mobileOpen ? "max-h-[520px] opacity-100" : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <div className="container mx-auto flex flex-col gap-1 px-4 py-5 sm:px-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) => {
                event.preventDefault();
                handleClick(link.href);
              }}
              className={`rounded-xl px-4 py-3 text-base transition ${
                activeSection === link.href.slice(1)
                  ? "bg-gold-400/10 text-gold-300"
                  : "text-ink-200 hover:bg-white/5 hover:text-ink-50"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              handleClick("#contact");
            }}
            className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-gold-400 px-5 py-3 font-medium text-ink-950"
          >
            预约咨询
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </nav>
  );
}
