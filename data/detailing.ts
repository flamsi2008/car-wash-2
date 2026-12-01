// Єдине джерело даних лендингу. Редагуйте значення нижче — інтерфейс оновиться автоматично.

export type Service = {
  name: string
  description: string
  price: string
  duration: string
}

export type ServiceCategory = {
  id: string
  title: string
  summary: string
  services: Service[]
}

export type GalleryItem = {
  src: string
  alt: string
  title: string
  tag: string
}

export const studio = {
  name: 'OBSIDIAN',
  fullName: 'OBSIDIAN Detailing Studio',
  tagline: 'Студія детейлінгу',
  seo: {
    title: 'OBSIDIAN — студія детейлінгу преміум-класу',
    description:
      'Детейлінг-мийка, полірування кузова, керамічні покриття, антигравійна плівка та хімчистка салону. Запис через Instagram або Telegram.',
  },
  hero: {
    eyebrow: 'Детейлінг · Захист · Догляд',
    titleLines: ['Бездоганність', 'у кожній деталі'],
    offer:
      'Повертаємо кузову глибину кольору, а салону — відчуття нового авто. Працюємо вручну, за технологіями виробників, без поспіху.',
    primaryCta: 'Записатися',
    secondaryCta: 'Переглянути прайс',
    image: {
      src: '/images/hero-car.png',
      alt: 'Чорне спортивне купе з глянцевим покриттям у темній студії детейлінгу',
    },
  },
  principles: [
    { title: 'Ручна робота', text: 'Кожен етап виконується майстром, без конвеєра.' },
    { title: 'Професійна хімія', text: 'Матеріали з чіткою технологією нанесення.' },
    { title: 'Прозорий кошторис', text: 'Вартість узгоджуємо після огляду авто.' },
  ],
  priceNote:
    'Ціни орієнтовні та залежать від класу й стану автомобіля. Точну вартість назвемо після огляду.',
  currency: '₴',
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'wash',
    title: 'Детейлінг-мийка',
    summary: 'Безпечне двофазне миття і делікатний догляд за ЛФП.',
    services: [
      {
        name: 'Двофазна мийка кузова',
        description: 'Безконтактна піна, ручне миття методом двох відер, сушка мікрофіброю.',
        price: 'від 900 ₴',
        duration: '1,5–2 год',
      },
      {
        name: 'Глибоке очищення кузова',
        description: 'Видалення бітуму, металевих вкраплень і очищення глиною.',
        price: 'від 2 200 ₴',
        duration: '3–4 год',
      },
      {
        name: 'Мийка дисків і арок',
        description: 'Делікатне очищення дисків, суппортів та колісних арок.',
        price: 'від 700 ₴',
        duration: '1 год',
      },
    ],
  },
  {
    id: 'polish',
    title: 'Полірування кузова',
    summary: 'Корекція подряпин і голограм, відновлення глибини кольору.',
    services: [
      {
        name: 'Відновлювальне полірування',
        description: 'Одноетапне полірування для свіжого блиску та прибирання дрібних дефектів.',
        price: 'від 6 500 ₴',
        duration: '1 день',
      },
      {
        name: 'Абразивне полірування',
        description: 'Багатоетапна корекція ЛФП з контролем товщини покриття.',
        price: 'від 12 000 ₴',
        duration: '2–3 дні',
      },
      {
        name: 'Полірування оптики',
        description: 'Відновлення прозорості фар і ліхтарів.',
        price: 'від 1 500 ₴',
        duration: '2 год',
      },
    ],
  },
  {
    id: 'protection',
    title: 'Кераміка та плівка',
    summary: 'Довготривалий захист лакофарбового покриття.',
    services: [
      {
        name: 'Керамічне покриття',
        description: 'Гідрофобний захисний шар з підготовкою та поліруванням кузова.',
        price: 'від 14 000 ₴',
        duration: '2–3 дні',
      },
      {
        name: 'Антигравійна плівка — фронт',
        description: 'Капот, бампер, крила, дзеркала та фари.',
        price: 'від 28 000 ₴',
        duration: '2–3 дні',
      },
      {
        name: 'Антигравійна плівка — повне оклеювання',
        description: 'Повний захист кузова поліуретановою плівкою.',
        price: 'від 75 000 ₴',
        duration: '5–7 днів',
      },
    ],
  },
  {
    id: 'interior',
    title: 'Хімчистка салону',
    summary: 'Глибоке очищення та догляд за всіма матеріалами інтер’єру.',
    services: [
      {
        name: 'Комплексна хімчистка',
        description: 'Сидіння, стеля, підлога, карти дверей, багажник.',
        price: 'від 4 500 ₴',
        duration: '6–8 год',
      },
      {
        name: 'Очищення та догляд за шкірою',
        description: 'Делікатне очищення і кондиціонування шкіряних поверхонь.',
        price: 'від 2 500 ₴',
        duration: '3–4 год',
      },
      {
        name: 'Озонування салону',
        description: 'Усунення сторонніх запахів і бактерій.',
        price: 'від 800 ₴',
        duration: '1 год',
      },
    ],
  },
  {
    id: 'packages',
    title: 'Комплексні пакети',
    summary: 'Поєднання послуг для максимального результату.',
    services: [
      {
        name: 'Пакет «Оновлення»',
        description: 'Глибоке очищення кузова, відновлювальне полірування, хімчистка салону.',
        price: 'від 12 000 ₴',
        duration: '2 дні',
      },
      {
        name: 'Пакет «Захист»',
        description: 'Корекція ЛФП, керамічне покриття кузова, дисків і скла.',
        price: 'від 22 000 ₴',
        duration: '3–4 дні',
      },
      {
        name: 'Пакет «Абсолют»',
        description: 'Антигравійна плівка на фронт, кераміка на решту кузова, хімчистка.',
        price: 'від 45 000 ₴',
        duration: '5–6 днів',
      },
    ],
  },
]

export const gallery: GalleryItem[] = [
  {
    src: '/images/gallery-side.png',
    alt: 'Бічний профіль темного седана з довгими відблисками світла на дверях',
    title: 'Седан після полірування',
    tag: 'Кузов',
  },
  {
    src: '/images/gallery-headlight.png',
    alt: 'Макрознімок прозорої світлодіодної фари',
    title: 'Відновлення оптики',
    tag: 'Оптика',
  },
  {
    src: '/images/gallery-interior.png',
    alt: 'Чистий салон із чорною шкіряною обробкою',
    title: 'Хімчистка та догляд за шкірою',
    tag: 'Салон',
  },
  {
    src: '/images/gallery-body.png',
    alt: 'Дзеркальне відображення ламп на відполірованому капоті',
    title: 'Корекція ЛФП',
    tag: 'Кузов',
  },
  {
    src: '/images/gallery-wheel.png',
    alt: 'Глянцевий чорний диск і супорт після керамічного покриття',
    title: 'Кераміка на диски',
    tag: 'Кузов',
  },
  {
    src: '/images/gallery-ppf.png',
    alt: 'Майстер наносить прозору антигравійну плівку на бампер',
    title: 'Антигравійна плівка',
    tag: 'Захист',
  },
]

export const contacts = {
  address: 'вул. Прикладна, 1, Київ',
  mapUrl: 'https://maps.google.com/?q=Київ',
  phone: '+380 00 000 00 00',
  phoneHref: 'tel:+380000000000',
  schedule: [
    { days: 'Пн — Пт', hours: '09:00 — 20:00' },
    { days: 'Сб', hours: '10:00 — 18:00' },
    { days: 'Нд', hours: 'За попереднім записом' },
  ],
  instagram: {
    handle: '@obsidian.detailing',
    url: 'https://instagram.com/obsidian.detailing',
  },
  telegram: {
    handle: '@obsidian_detailing',
    url: 'https://t.me/obsidian_detailing',
  },
}

export const navigation = [
  { label: 'Послуги', href: '#services' },
  { label: 'Роботи', href: '#gallery' },
  { label: 'Контакти', href: '#contacts' },
]
