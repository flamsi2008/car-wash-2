import { ArrowUpRight, MapPin, Phone } from 'lucide-react'
import { contacts } from '@/data/detailing'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { InstagramIcon, TelegramIcon } from '@/components/social-icons'

const channels = [
  { label: 'Instagram', handle: contacts.instagram.handle, url: contacts.instagram.url, Icon: InstagramIcon },
  { label: 'Telegram', handle: contacts.telegram.handle, url: contacts.telegram.url, Icon: TelegramIcon },
]

export function Contact() {
  return (
    <section aria-labelledby="contacts-title" id="contacts" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
      <SectionHeading
        id="contacts-title"
        index="03"
        label="Запис"
        title={
          <>
            Запишіться <span className="text-muted-foreground">на огляд авто</span>
          </>
        }
        aside="Напишіть нам у зручний месенджер — підберемо послуги та час візиту."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {channels.map(({ label, handle, url, Icon }, i) => (
          <Reveal key={label} delay={i * 100}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex min-h-56 flex-col justify-between overflow-hidden rounded-xl border border-border bg-card/60 p-6 transition-colors duration-500 hover:border-foreground hover:bg-foreground hover:text-background md:min-h-72 md:p-10"
            >
              <div className="flex items-start justify-between">
                <Icon className="size-7" />
                <ArrowUpRight className="size-6 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </div>
              <div>
                <p className="text-sm opacity-60">Записатися через {label}</p>
                <p className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] md:text-5xl">{label}</p>
                <p className="mt-2 text-sm opacity-60">{handle}</p>
              </div>
            </a>
          </Reveal>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <Reveal className="rounded-xl border border-border p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Адреса</p>
          <address className="mt-4 flex items-start gap-3 not-italic">
            <MapPin className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span className="text-lg">{contacts.address}</span>
          </address>
          <a
            href={contacts.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Відкрити на мапі <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </Reveal>

        <Reveal delay={100} className="rounded-xl border border-border p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Графік роботи</p>
          <dl className="mt-4 divide-y divide-border">
            {contacts.schedule.map((row) => (
              <div key={row.days} className="flex justify-between gap-4 py-2.5 text-sm first:pt-0">
                <dt className="text-muted-foreground">{row.days}</dt>
                <dd className="text-right">{row.hours}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={200} className="rounded-xl border border-border p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Телефон</p>
          <a
            href={contacts.phoneHref}
            className="mt-4 flex items-center gap-3 text-lg transition-colors hover:text-primary"
          >
            <Phone className="size-4 shrink-0 text-primary" aria-hidden="true" />
            {contacts.phone}
          </a>
          <p className="mt-6 text-sm text-muted-foreground">Дзвінки приймаємо в робочі години.</p>
        </Reveal>
      </div>
    </section>
  )
}
