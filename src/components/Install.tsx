import { useEffect, useRef, useState } from "react"
import { spotlightOnMove } from "../lib/spotlight"

interface Tab {
  id: string
  label: string
  sublabel: string
  commands: string[]
  note: string
}

const tabs: Tab[] = [
  {
    id: "claude-code",
    label: "Claude Code",
    sublabel: "自动更新的插件",
    commands: ["claude plugin install mattpocock-skills@claude-plugins-official"],
    note: "默认自动更新。你是在订阅，而不是复刻。",
  },
  {
    id: "codex",
    label: "Codex",
    sublabel: "自动更新的插件",
    commands: [
      "codex plugin marketplace add mattpocock/skills",
      "codex plugin add mattpocock-skills@mattpocock",
    ],
    note: "启动时自动更新。",
  },
  {
    id: "copilot",
    label: "GitHub Copilot",
    sublabel: "CLI 与 VS Code · 自动更新",
    commands: [
      "copilot plugin marketplace add mattpocock/skills",
      "copilot plugin install mattpocock-skills@mattpocock",
    ],
    note: "之后一次性地在 ~/.copilot/settings.json 里加上 extraKnownMarketplaces（见 README）即可自动更新。VS Code 里运行 Chat: Install Plugin From Source 并填入仓库地址，每天更新一次。",
  },
  {
    id: "gemini",
    label: "Gemini CLI",
    sublabel: "手动更新",
    commands: [
      "gemini skills install https://github.com/mattpocock/skills.git --path skills/engineering",
      "gemini skills install https://github.com/mattpocock/skills.git --path skills/productivity",
    ],
    note: "重新运行这两条命令即可更新。",
  },
  {
    id: "other",
    label: "其他 agent / 可编辑文件",
    sublabel: "手动更新 · 据为己有",
    commands: ["npx skills@latest add mattpocock/skills -a <agent>"],
    note: "省略 -a 则由你选择安装到哪些 agent（cursor、opencode、devin、windsurf、amp、pi）。务必包含 setup-matt-pocock-skills。更新运行 npx skills@latest update，新技能需重新运行 add。",
  },
]

const steps = [
  {
    num: "01",
    title: "获取技能",
    description: "选择上方任一方式安装技能集",
  },
  {
    num: "02",
    title: "运行 /setup-matt-pocock-skills",
    description: "每个仓库运行一次，配置追踪器、标签和文档位置",
  },
  {
    num: "03",
    title: "搞定——准备开干",
    description: "在 agent 中直接调用各种技能",
  },
]

export function Install() {
  const [activeTab, setActiveTab] = useState(0)
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const timerRef = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const ta = document.createElement("textarea")
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand("copy")
      ta.remove()
    }
    setCopiedKey(key)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setCopiedKey(null), 2000)
  }

  return (
    <section
      id="install"
      className="relative py-20 sm:py-28 border-t border-ink-800 overflow-visible"
    >
      {/* Atmospheric background */}
      <div className="absolute inset-0 bg-mesh-amber opacity-50" />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Header — left-aligned */}
        <div className="mb-12 reveal-on-scroll">
          <span className="section-eyebrow">
            // 安装 · 30 秒搞定
          </span>
          <h2 className="section-title text-3xl sm:text-4xl md:text-5xl">
            开始使用
          </h2>
          <p className="mt-4 text-ink-400 leading-relaxed max-w-[55ch]">
            插件会自己更新。skills.sh 式安装则把可编辑文件复制到你的项目里，要手动更新。每个 agent 只选一种——两个都装会让你每个技能都有两份。
          </p>
        </div>

        {/* Tab selector — spotlight border on active */}
        <div role="tablist" aria-label="安装方式" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
          {tabs.map((tab, idx) => (
            <button
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={activeTab === idx}
              aria-controls={`panel-${tabs[activeTab]?.id ?? tab.id}`}
              tabIndex={activeTab === idx ? 0 : -1}
              key={tab.id}
              onClick={() => setActiveTab(idx)}
              onKeyDown={(e) => {
                if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return
                e.preventDefault()
                const dir = e.key === "ArrowRight" ? 1 : -1
                const next = (idx + dir + tabs.length) % tabs.length
                setActiveTab(next)
                document.getElementById(`tab-${tabs[next].id}`)?.focus()
              }}
              className={`spotlight-border group text-left p-5 rounded-xl border transition-all ${
                activeTab === idx
                  ? "border-amber-500/40 bg-ink-850"
                  : "border-ink-800 bg-ink-900 hover:bg-ink-850 hover:border-ink-700"
              }`}
              onMouseMove={spotlightOnMove}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className={`font-mono text-xs ${activeTab === idx ? "text-amber-500" : "text-ink-700"}`}>
                  [{String(idx + 1).padStart(2, "0")}]
                </span>
                <span className={`text-sm font-semibold ${activeTab === idx ? "text-ink-100" : "text-ink-300"}`}>
                  {tab.label}
                </span>
              </div>
              <p className="text-xs text-ink-600">{tab.sublabel}</p>
            </button>
          ))}
        </div>

        {/* Terminal block — spotlight border, glass */}
        <div
          role="tabpanel"
          id={`panel-${tabs[activeTab].id}`}
          aria-labelledby={`tab-${tabs[activeTab].id}`}
          className="spotlight-border rounded-2xl border border-ink-800 bg-ink-950/80 overflow-hidden shadow-diffuse reveal-on-scroll"
          onMouseMove={spotlightOnMove}
        >
          {/* Terminal header */}
          <div className="flex items-center gap-3 px-5 py-3 border-b border-ink-800/80 bg-ink-900/60">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-amber-500/50" />
              <span className="w-3 h-3 rounded-full bg-sage-500/40" />
              <span className="w-3 h-3 rounded-full bg-blue-500/40" />
            </div>
            <span className="font-mono text-xs text-ink-600">bash — 80×24</span>
            <span className="font-mono text-xs text-ink-700 ml-auto">
              ~/projects/my-app
            </span>
          </div>

          {/* Command — with blinking cursor */}
          <div className="p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <span className="select-none font-mono text-sm text-sage-400 mt-0.5">$</span>
              <div className="flex-1">
                {tabs[activeTab].commands.map((cmd) => (
                  <code key={cmd} className="block font-mono text-sm sm:text-base text-ink-200 break-all">
                    {cmd}
                  </code>
                ))}
                <span className="inline-block w-2 h-4 bg-amber-500 ml-1 animate-blink align-middle" />
              </div>
              <button
                type="button"
                aria-live="polite"
                aria-label="复制安装命令"
                onClick={() => handleCopy(tabs[activeTab].commands.join("\n"), tabs[activeTab].id)}
                className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2.5 -my-1 rounded-lg text-xs font-mono text-ink-300 border border-ink-800 hover:text-amber-400 hover:bg-ink-800/60 hover:border-ink-600 active:scale-[0.97] transition-[color,background-color,border-color,transform] duration-200"
              >
                {copiedKey === tabs[activeTab].id ? (
                  <span className="text-sage-400">✓ 已复制</span>
                ) : (
                  "复制"
                )}
              </button>
            </div>

            {/* Note */}
            <p className="mt-5 text-xs text-ink-600 leading-relaxed max-w-[65ch]">
              {tabs[activeTab].note}
            </p>
          </div>
        </div>

        {/* Steps — sticky stack pattern */}
        <div className="mt-16 pb-32">
          <span className="font-mono text-xs uppercase tracking-widest text-ink-600 mb-6 block">
            // 三步搞定
          </span>
          <div className="space-y-4">
            {steps.map((step, idx) => (
              <div
                key={step.num}
                className="group flex items-start gap-4 sm:gap-6 p-5 rounded-xl border border-ink-800 bg-ink-900/50 hover:bg-ink-850 hover:border-ink-700 transition-all spotlight-border"
                style={
                  {
                    "--stagger-index": idx,
                    position: "sticky",
                    top: `calc(4.5rem + ${idx * 1.5}rem)`,
                    zIndex: 10 - idx,
                  } as React.CSSProperties
                }
                onMouseMove={spotlightOnMove}
              >
                <span className="font-mono text-2xl sm:text-3xl font-bold text-ink-800 group-hover:text-amber-500/30 transition-colors">
                  {step.num}
                </span>
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-ink-100 mb-1">
                    {step.title}
                  </h4>
                  <p className="text-xs text-ink-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>
                <span className="font-mono text-xs text-ink-700 group-hover:text-amber-500/40 transition-colors">
                  {idx < steps.length - 1 ? "↓" : "●"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
