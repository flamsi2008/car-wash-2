'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Plus, X } from 'lucide-react'
import { gallery } from '@/data/detailing'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

const layout = [
  'md:col-span-8 md:aspect-[16/9]',
  'md:col-span-4 md:aspect-auto',
  'md:col-span-4 md:aspect-[4/5]',
  'md:col-span-4 md:aspect-[4/5]',
  'md:col-span-4 md:aspect-[4/5]',
  'md:col-span-12 md:aspect-[21/9]',
]

export function Gallery() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const current = gallery[index]

  const open = (i: number) => {
    setIndex(i)
    dialogRef.current?.showModal()
  }
  const close = () => dialogRef.current?.close()
  const step = (delta: number) => setIndex((i) => (i + delta + gallery.length) % gallery.length)

  return (
    <section aria-labelledby="gallery-title" id="gallery" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
      <SectionHeading
        id="gallery-title"
        index="02"
        label="Роботи"
        title={
          <>
            Результат, <span className="text-muted-foreground">який видно у відображенні</span>
          </>
        }
        aside="Кузов, оптика, салон. Натисніть на фото, щоб переглянути у повному розмірі."
      />

      <ul className="grid grid-cols-1 gap-4 md:grid-cols-12">
        {gallery.map((item, i) => (
          <Reveal
            as="li"
            key={item.src}
            delay={(i % 3) * 100}
            className={cn('aspect-[4/3]', layout[i % layout.length])}
          >
            <button
              type="button"
              onClick={() => open(i)}
              className="group relative block size-full overflow-hidden rounded-xl bg-card"
              aria-label={`Переглянути: ${item.title}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 768px) 66vw, 100vw"
                className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-left md:p-6">
                <span>
                  <span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">{item.tag}</span>
                  <span className="mt-1 block font-display text-lg font-medium tracking-tight">{item.title}</span>
                </span>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-foreground/20 bg-background/40 backdrop-blur transition-all duration-500 group-hover:rotate-90 group-hover:bg-foreground group-hover:text-background">
                  <Plus className="size-4" aria-hidden="true" />
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={current.title}
        onClick={(e) => e.target === e.currentTarget && close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        className="m-auto max-h-none max-w-none bg-transparent p-0 text-foreground backdrop:bg-background/95 backdrop:backdrop-blur-sm open:animate-in open:fade-in open:zoom-in-95"
      >
        <div className="flex h-[100dvh] w-screen flex-col px-4 py-4 md:px-10 md:py-8">
          <div className="flex items-center justify-between pb-4">
            <p className="text-sm">
              <span className="text-muted-foreground">
                {String(index + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
              </span>
              <span className="ml-4 font-display font-medium">{current.title}</span>
            </p>
            <button
              type="button"
              onClick={close}
              aria-label="Закрити перегляд"
              className="flex size-11 items-center justify-center rounded-full border border-border transition-colors hover:bg-foreground hover:text-background"
            >
              <X className="size-5" />
            </button>
          </div>
          <div className="relative min-h-0 flex-1">
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              fill
              sizes="100vw"
              className="animate-in fade-in object-contain duration-500"
            />
          </div>
          <div className="flex justify-center gap-3 pt-4">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Попереднє фото"
              className="flex size-12 items-center justify-center rounded-full border border-border transition-colors hover:bg-foreground hover:text-background"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Наступне фото"
              className="flex size-12 items-center justify-center rounded-full border border-border transition-colors hover:bg-foreground hover:text-background"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </dialog>
    </section>
  )
}
