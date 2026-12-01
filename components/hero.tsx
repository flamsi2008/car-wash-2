import Image from 'next/image'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { contacts, studio } from '@/data/detailing'

export function Hero() {
  const { hero, principles } = studio

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          priority
          sizes="100vw"
          className="animate-hero-zoom object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/0" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-background/40" />
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pb-10 pt-32 md:px-8 md:pb-14">
        <p className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
          <span className="h-px w-10 bg-primary" />
          {hero.eyebrow}
        </p>

        <h1 className="font-display text-[clamp(2.75rem,9vw,8.5rem)] font-semibold leading-[0.92] tracking-[-0.045em]">
          {hero.titleLines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <span
                className={`animate-rise block ${i === 1 ? 'text-metal' : ''}`}
                style={{ animationDelay: `${150 + i * 120}ms` }}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            {hero.offer}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={contacts.telegram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-foreground pl-7 pr-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              {hero.primaryCta}
              <span className="flex size-10 items-center justify-center rounded-full bg-background text-foreground transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="size-4" />
              </span>
            </a>
            <a
              href="#services"
              className="group inline-flex h-14 items-center gap-3 rounded-full border border-border px-7 text-sm transition-colors hover:border-foreground/40"
            >
              {hero.secondaryCta}
              <ArrowDownRight className="size-4 transition-transform duration-500 group-hover:translate-y-0.5" />
            </a>
          </div>
        </div>

        <ul className="mt-14 grid grid-cols-1 border-t border-border sm:grid-cols-3">
          {principles.map((p, i) => (
            <li
              key={p.title}
              className="flex gap-4 border-b border-border py-5 sm:border-b-0 sm:border-l sm:px-6 sm:first:border-l-0 sm:first:pl-0"
            >
              <span className="font-display text-xs text-muted-foreground">0{i + 1}</span>
              <div>
                <p className="text-sm font-medium">{p.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
