import { contacts, navigation, studio } from '@/data/detailing'

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-7xl px-5 pt-16 md:px-8">
        <p
          aria-hidden="true"
          className="text-metal select-none font-display text-[clamp(4rem,19vw,17rem)] font-semibold leading-[0.8] tracking-[-0.06em]"
        >
          {studio.name}
        </p>
        <div className="flex flex-col gap-6 border-t border-border py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {studio.fullName}
          </p>
          <nav aria-label="Навігація у футері">
            <ul className="flex flex-wrap gap-6">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition-colors hover:text-foreground">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={contacts.instagram.url} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-foreground">
                  Instagram
                </a>
              </li>
              <li>
                <a href={contacts.telegram.url} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-foreground">
                  Telegram
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
