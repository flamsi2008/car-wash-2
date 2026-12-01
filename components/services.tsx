'use client'

import { useState, type KeyboardEvent } from 'react'
import { ArrowUpRight, Clock } from 'lucide-react'
import { contacts, serviceCategories, studio } from '@/data/detailing'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

export function Services() {
  const [activeId, setActiveId] = useState(serviceCategories[0].id)
  const active = serviceCategories.find((c) => c.id === activeId) ?? serviceCategories[0]

  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const delta = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (!delta) return
    e.preventDefault()
    const next = (index + delta + serviceCategories.length) % serviceCategories.length
    setActiveId(serviceCategories[next].id)
    document.getElementById(`tab-${serviceCategories[next].id}`)?.focus()
  }

  return (
    <section aria-labelledby="services-title" id="services" className="mx-auto w-full max-w-7xl overflow-x-hidden px-5 py-24 md:px-8 md:py-36">
      <SectionHeading
        id="services-title"
        index="01"
        label="Послуги"
        title={
          <>
            Послуги <span className="text-muted-foreground">та вартість</span>
          </>
        }
        aside={studio.priceNote}
      />

      <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
        <Reveal className="min-w-0 md:col-span-4">
          <div
            role="tablist"
            aria-label="Категорії послуг"
            aria-orientation="vertical"
            className="flex min-w-0 flex-wrap gap-2 md:flex-col md:flex-nowrap md:gap-0"
          >
            {serviceCategories.map((cat, i) => {
              const selected = cat.id === activeId
              return (
                <button
                  key={cat.id}
                  id={`tab-${cat.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`panel-${cat.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(cat.id)}
                  onKeyDown={(e) => onTabKeyDown(e, i)}
                  className={cn(
                    'group flex min-w-0 max-w-full items-center gap-4 rounded-full border px-4 py-2.5 text-left text-sm transition-colors md:rounded-none md:border-0 md:border-b md:px-0 md:py-6',
                    selected
                      ? 'border-foreground bg-foreground text-background md:border-border md:bg-transparent md:text-foreground'
                      : 'border-border text-muted-foreground hover:text-foreground',
                  )}
                >
                  <span className="hidden font-display text-xs md:inline">0{i + 1}</span>
                  <span className="min-w-0 break-words font-display text-sm font-medium tracking-tight md:text-2xl">{cat.title}</span>
                  <span
                    className={cn(
                      'ml-auto hidden h-px bg-foreground transition-all duration-500 md:block',
                      selected ? 'w-10' : 'w-0 group-hover:w-4',
                    )}
                  />
                </button>
              )
            })}
          </div>
        </Reveal>

        <div
          key={active.id}
          id={`panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${active.id}`}
          className="min-w-0 animate-in fade-in slide-in-from-bottom-2 duration-700 md:col-span-8"
        >
          <p className="mb-8 break-words text-muted-foreground">{active.summary}</p>
          <ul className="grid grid-cols-1 gap-4">
            {active.services.map((service) => (
              <li
                key={service.name}
                className="group relative min-w-0 overflow-hidden rounded-xl border border-border bg-card/60 p-5 transition-all duration-500 hover:-translate-y-0.5 hover:border-foreground/25 md:p-8"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-foreground/[0.04] to-transparent transition-transform duration-1000 group-hover:translate-x-full"
                />
                <div className="relative flex min-w-0 flex-col gap-6 md:flex-row md:items-start md:justify-between">
                  <div className="min-w-0 max-w-md">
                    <h3 className="text-pretty break-words font-display text-xl font-medium tracking-tight md:text-2xl">{service.name}</h3>
                    <p className="mt-2 break-words text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                  </div>
                  <div className="flex min-w-0 flex-wrap items-end justify-between gap-x-6 gap-y-2 md:shrink-0 md:flex-col md:flex-nowrap md:items-end">
                    <p className="font-display text-2xl font-semibold tracking-tight">{service.price}</p>
                    <p className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-muted-foreground">
                      <Clock className="size-3.5" aria-hidden="true" />
                      {service.duration}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <a
            href={contacts.telegram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Уточнити вартість для вашого авто
            <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  )
}
