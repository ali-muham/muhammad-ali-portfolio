type BrandProps = { light?: boolean; compact?: boolean }

export function Brand({ light = false, compact = false }: BrandProps) {
  return (
    <a href="/" aria-label="Muhammad Ali, home" className={`inline-flex min-w-0 items-center gap-2 ${light ? 'text-primary-foreground' : 'text-foreground'}`}>
      <span aria-hidden="true" className={`grid size-10 shrink-0 place-items-center rounded-full border border-primary font-display text-sm font-semibold tracking-[-0.08em] ${light ? 'text-primary-foreground' : 'text-primary'}`}>MA</span>
      {!compact && <span className="min-w-0 whitespace-nowrap font-display text-[length:clamp(0.75rem,3.2vw,1.125rem)] font-semibold tracking-[-0.03em]">Muhammad Ali</span>}
    </a>
  )
}
