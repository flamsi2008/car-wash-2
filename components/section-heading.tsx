import type { ReactNode } from 'react'
import { Reveal } from '@/components/reveal'

type SectionHeadingProps = {
  index: string
  label: string
  title: ReactNode
  aside?: ReactNode
  id?: string
}

export function SectionHeading({ index, label, title, aside, id }: SectionHeadingProps) {
  return (
    <div className="mb-14 grid grid-cols-1 gap-8 border-t border-border pt-6 md:mb-20 md:grid-cols-12">
      <Reveal className="flex min-w-0 flex-wrap gap-4 text-xs uppercase tracking-[0.3em] text-muted-foreground md:col-span-3">
        <span>{index}</span>
        <span>{label}</span>
      </Reveal>
      <Reveal delay={100} className="min-w-0 md:col-span-6">
        <h2
          id={id}
          className="text-balance break-words font-display text-4xl font-semibold leading-[1] tracking-[-0.04em] md:text-6xl"
        >
          {title}
        </h2>
      </Reveal>
      {aside ? (
        <Reveal delay={200} className="min-w-0 break-words text-sm leading-relaxed text-muted-foreground md:col-span-3 md:self-end">
          {aside}
        </Reveal>
      ) : null}
    </div>
  )
}
