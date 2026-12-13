const marqueeItems = [
  "小巧",
  "易改造",
  "可组合",
  "任何模型",
  "grill-me",
  "tdd",
  "code-review",
  "domain-modeling",
  "wayfinder",
  "triage",
  "prototype",
  "research",
  "implement-spec",
  "retro",
  "pr",
]

export function Footer() {
  return (
    <footer className="relative border-t border-ink-800 bg-ink-950">
      {/* Kinetic marquee — brand values scrolling */}
      <div className="group/marquee overflow-hidden py-12 border-b border-ink-800/60">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              aria-hidden={i >= marqueeItems.length}
              className="mx-6 text-3xl sm:text-5xl font-bold tracking-tight text-ink-700"
            >
              {item}
              <span className="text-amber-500/30 ml-6">/</span>
            </span>
          ))}
        </div>
      </div>

      {/* CTA section — asymmetric, left-aligned */}
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Left: headline */}
          <div className="lg:col-span-7">
            <span className="section-eyebrow">
              // 最终行动
            </span>
            <h2 className="section-title text-3xl sm:text-4xl md:text-5xl max-w-xl">
              交付你职业生涯中
              <span className="text-amber-500">最好的应用</span>
            </h2>
            <p className="mt-4 text-ink-400 leading-relaxed max-w-[55ch]">
              玩得开心。把这些技能变成你自己的。随便折腾。
            </p>
          </div>

          {/* Right: CTAs */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <a
              href="#install"
              className="group inline-flex items-center justify-between gap-3 px-6 py-4 rounded-xl text-sm font-semibold text-ink-950 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 active:scale-[0.98] transition-[background-color,transform] duration-200 shadow-diffuse"
            >
              <span>30 秒安装</span>
              <svg aria-hidden="true" className="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="https://www.aihero.dev/s/skills-newsletter"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between gap-3 px-6 py-4 rounded-xl text-sm font-mono text-ink-300 glass hover:text-ink-100 hover:border-ink-600 active:scale-[0.98] transition-[color,border-color,transform] duration-200"
            >
              <span>加入 60,000+ 订阅者</span>
              <span className="text-amber-500">→</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar — terminal style */}
      <div className="border-t border-ink-800/60">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-xs text-ink-500">
          <div className="flex items-center gap-3">
            <span className="text-amber-500">~</span>
            <span>skills · 写给真正工程师的技能集</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href="https://github.com/mattpocock/skills"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-2 py-2 -mx-2 rounded hover:text-amber-400 active:text-amber-500 transition-colors"
            >
              github
            </a>
            <a
              href="https://www.aihero.dev/s/skills-newsletter"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-2 py-2 -mx-2 rounded hover:text-amber-400 active:text-amber-500 transition-colors"
            >
              newsletter
            </a>
            <a
              href="https://skills.sh/mattpocock/skills"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-2 py-2 -mx-2 rounded hover:text-amber-400 active:text-amber-500 transition-colors"
            >
              skills.sh
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
