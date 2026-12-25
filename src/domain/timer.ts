export const IDLE_MS = 60_000
/** Conta só tempo em primeiro plano, até 60 s depois da última interação. */
export class ActiveTimer {
  private total = 0
  private mark: number | null = null
  private last: number
  constructor(now: number, visible = true, private idle = IDLE_MS) { this.last = now; if (visible) this.mark = now }
  private settle(now: number) {
    if (this.mark === null) return
    const end = Math.min(now, this.last + this.idle)
    if (end > this.mark) this.total += end - this.mark
    this.mark = now
  }
  activity(now: number) { if (this.mark === null) return; this.settle(now); this.last = now }
  hide(now: number) { this.settle(now); this.mark = null }
  show(now: number) { if (this.mark === null) { this.mark = now; this.last = now } }
  seconds(now: number) { this.settle(now); return Math.floor(this.total / 1000) }
}
