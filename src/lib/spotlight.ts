import type { MouseEvent } from "react"

/** Set --spot-x/--spot-y on the hovered element, once per frame. */
export function spotlightOnMove(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget
  if (el.dataset.spotRaf) return
  el.dataset.spotRaf = "1"
  requestAnimationFrame(() => {
    delete el.dataset.spotRaf
    const r = el.getBoundingClientRect()
    el.style.setProperty("--spot-x", `${e.clientX - r.left}px`)
    el.style.setProperty("--spot-y", `${e.clientY - r.top}px`)
  })
}
