import type { LocalizedText } from './i18n';

const image = (filename: string) => `${import.meta.env.BASE_URL}images/${filename.split('/').map(encodeURIComponent).join('/')}`;

const newImages = (slug: string, count: number) => Array.from({ length: count }, (_, i) => image(`new/${slug}/${String(i + 1).padStart(2, '0')}.webp`));

export const marqueeImages = [
  "3dgameschool — 2026-10-03 в 18.13.03.png",
  "3dgameschool — 2026-10-03 в 18.13.31.png",
  "3dgameschool — 2026-10-03 в 18.15.01.png",
  "3dgameschool — 2026-10-03 в 18.16.38.png",
  "3dgameschool — 2026-10-03 в 18.17.45.png",
  "3dgameschool — 2026-10-03 в 18.19.17.png",
  "3dgameschool — 2026-10-03 в 18.19.58.png",
  "3dgameschool — 2026-10-03 в 18.20.27.png",
  "3dgameschool — 2026-10-03 в 18.23.40.png",
  "3dgameschool — 2026-10-03 в 18.24.46.png",
  "3dgameschool — 2026-10-03 в 18.27.57.png",
  "3dgameschool — 2026-10-03 в 18.29.38.png",
  "3dgameschool — 2026-10-03 в 18.30.25.png",
  "3dgameschool — 2026-10-03 в 18.31.07.png",
  "3dgameschool — 2026-10-03 в 18.31.44.png",
  "3dgameschool — 2026-10-03 в 18.33.16.png",
  "3dgameschool — 2026-10-03 в 18.37.03.png",
  "3dgameschool — 2026-10-03 в 18.38.30.png",
  "3dgameschool — 2026-10-03 в 18.38.54.png",
  "3dgameschool — 2026-10-03 в 18.40.50.png",
  "3dgameschool — 2026-10-03 в 18.43.04.png",
  "kotiki1.jpg",
  "kotiki3.png",
  "kotiki4.png",
  "kotiki5.png",
  "kotiki6.png",
  "kotiki7.png",
  "maxkino1.png",
  "maxkino7.png"
].map(image).concat(newImages('phone-clicker', 7), newImages('bubble-guys', 7));

export const services = [
  { name: 'WEB & B2B SERVICES', description: { ru: 'Разработка веб-сайтов, B2B-сервисов и сложных цифровых платформ под задачи бизнеса.', en: 'Custom websites, B2B platforms, and digital services built for business growth.' } },
  { name: 'GAME DEV & INTERACTIVE 3D', description: { ru: 'Создание 2D/3D игр для WebGL, браузерных площадок и Android.', en: '2D/3D game development for WebGL, browsers, and Android.' } },
  { name: 'TELEGRAM BOTS & AUTOMATION', description: { ru: 'Разработка ботов, автоматизированных систем, парсеров и скриптов взаимодействия.', en: 'High-load Telegram bots, custom scrapers, and workflow automation scripts.' } },
  { name: 'UI/UX & PRODUCT DESIGN', description: { ru: 'Проектирование понятных интерфейсов и визуального стиля, удерживающего пользователей.', en: 'User-centric UI/UX design and visual identities built for high engagement.' } },
  { name: 'FULL-CYCLE PRODUCT MANAGEMENT', description: { ru: 'Полный цикл: от идеи и архитектуры до быстрой сборки MVP, тестов и вывода в продакшн.', en: 'End-to-end management: from raw concept to rapid MVP launch and deployment.' } },
];

const projectImageSets: string[][] = [
  [],
  [
    "3dgameschool — 2026-10-03 в 18.24.46.png",
    "3dgameschool — 2026-10-03 в 18.13.03.png",
    "3dgameschool — 2026-10-03 в 18.13.31.png",
    "3dgameschool — 2026-10-03 в 18.15.01.png",
    "3dgameschool — 2026-10-03 в 18.16.38.png",
    "3dgameschool — 2026-10-03 в 18.17.45.png",
    "3dgameschool — 2026-10-03 в 18.19.17.png",
    "3dgameschool — 2026-10-03 в 18.19.58.png",
    "3dgameschool — 2026-10-03 в 18.20.27.png",
    "3dgameschool — 2026-10-03 в 18.23.40.png",
    "3dgameschool — 2026-10-03 в 18.27.57.png",
    "3dgameschool — 2026-10-03 в 18.29.38.png",
    "3dgameschool — 2026-10-03 в 18.30.25.png",
    "3dgameschool — 2026-10-03 в 18.31.07.png",
    "3dgameschool — 2026-10-03 в 18.31.44.png",
    "3dgameschool — 2026-10-03 в 18.33.16.png",
    "3dgameschool — 2026-10-03 в 18.37.03.png",
    "3dgameschool — 2026-10-03 в 18.38.30.png",
    "3dgameschool — 2026-10-03 в 18.38.54.png",
    "3dgameschool — 2026-10-03 в 18.40.50.png",
    "3dgameschool — 2026-10-03 в 18.43.04.png"
  ],
  [
    "browser1.png",
    "browser2.png",
    "browser3.png",
    "browser4.png"
  ],
  [
    "kotiki1.jpg",
    "kotiki3.png",
    "kotiki4.png",
    "kotiki5.png",
    "kotiki6.png",
    "kotiki7.png"
  ],
  [
    "osdkino1.jpg",
    "osdkino2.jpg",
    "osdkino3.jpg"
  ],
  [
    "maxkino1.png",
    "maxkino2.jpg",
    "maxkino3.jpg",
    "maxkino5.jpg",
    "maxkino6.jpg",
    "maxkino7.png"
  ]
].map(files => files.map(image));

export interface Project {
  id: string;
  name: LocalizedText;
  category: string;
  summary: LocalizedText;
  description: LocalizedText;
  stack: string;
  images: string[];
  previewImage: string;
  url?: string;
  trailerUrl?: string;
  additionalUrl?: string;
  additionalLinkLabel?: LocalizedText;
}

export const projects: Project[] = [
  {
    id: 'phone-clicker',
    url: 'https://yandex.ru/games/app/545388?lang=ru',
    trailerUrl: `${import.meta.env.BASE_URL}videos/phone-clicker.mp4`,
    name: { ru: 'Телефон Кликер: Симулятор Перекупа', en: 'Phone Clicker: Reseller Simulator' },
    category: 'HTML5 Game / Yandex Games',
    summary: { ru: 'Экономический кликер о покупке и перепродаже телефонов с обновлённым дизайном.', en: 'An economic clicker about buying and reselling phones, with a refreshed visual identity.' },
    description: { ru: 'Обновлённая версия игры для Яндекс Игр: покупайте и перепродавайте телефоны, развивайте бизнес и открывайте новые возможности. В игре есть сервис-центр, Trade-In, пассивный доход и боевой пропуск.', en: 'An updated Yandex Games clicker: buy and resell phones, grow your business and unlock new opportunities. Features include a service center, trade-ins, passive income and a battle pass.' },
    stack: 'HTML5, CSS, JavaScript, Web Audio API, Yandex Games SDK.',
    images: newImages('phone-clicker', 7),
    previewImage: image('new/phone-clicker/01.webp'),
  },
  {
    id: 'bubble-guys', trailerUrl: 'https://t.me/tootaken_dev/117',
    name: { ru: 'Bubble Guys', en: 'Bubble Guys' },
    category: '3D Game / Godot',
    summary: { ru: 'Яркая 3D-игра с раундами на аренах, костюмами и королевской битвой.', en: 'A colorful 3D game with arena rounds, costumes and battle royale modes.' },
    description: { ru: 'Bubble Guys — игра с сериями раундов и соперниками-ботами. Несколько форматов матчей, разнообразные арены, образы персонажа, награды и прогрессия. В галерее — игровой процесс и актуальное меню.', en: 'Bubble Guys is a round-based game against AI opponents, with multiple match formats, varied arenas, character outfits, rewards and progression. The gallery features gameplay and the current menu.' },
    stack: 'Godot, GDScript, Blender, WebGL, Android.', images: [...newImages('bubble-guys', 6), image('new/bubble-guys/menu-rustore.png')], previewImage: image('new/bubble-guys/01.webp'),
  },
  {
    id: 'break-and-steal-egg', url: 'https://playgama.com/game/break-steal-egg-rush',
    trailerUrl: 'https://t.me/tootaken_dev/107', additionalUrl: 'https://apps.microsoft.com/detail/9pj3sl570sc0?hl=en-US&gl=US', additionalLinkLabel: { ru: 'Microsoft Store', en: 'Microsoft Store' },
    name: { ru: 'Сломай и укради яйцо!', en: 'Break & Steal: Egg Rush' }, category: '3D WebGL Game / Godot',
    summary: { ru: 'Разбивайте яйца, находите питомцев и доставляйте добычу на базу.', en: 'Break eggs, discover pets and bring your loot back to base.' },
    description: { ru: '3D-игра с исследованием зон, яйцами и коллекцией питомцев. Игрок разбивает яйца, забирает питомцев на базу, развивает коллекцию и старается уйти от охранников.', en: 'A 3D game about exploring zones, breaking eggs and collecting pets. Bring pets to your base, grow your collection and escape the guards.' },
    stack: 'Godot, GDScript, Blender, WebGL.', images: newImages('break-and-steal-egg', 10), previewImage: image('new/break-and-steal-egg/01.webp'),
  },
  {
    id: 'apple-side', name: { ru: 'Веб-сайт Apple', en: 'Apple Website' }, category: 'E-commerce / Web Service',
    summary: { ru: 'Интернет-магазин техники с каталогом, оформлением заказов и точками самовывоза.', en: 'An online technology store with a catalog, orders and pickup locations.' },
    description: { ru: 'Веб-магазин с каталогом товаров и вариантами комплектации, оформлением заявок, самовывозом и административной панелью для управления товарами и заказами.', en: 'An online storefront with a product catalog, configuration options, order requests, pickup locations and an administration panel for products and orders.' },
    stack: 'React, TypeScript, Cloudflare D1, R2.', images: newImages('apple-side', 3), previewImage: image('new/apple-side/02.webp'),
  },
  {
    id: 'flower-garden', trailerUrl: 'https://t.me/tootaken_dev/110', name: { ru: 'Цветочный сад: Тайная оранжерея', en: 'Secret Greenhouse' }, category: '3D WebGL Game',
    summary: { ru: 'Игра о цветах и собственной волшебной оранжерее.', en: 'A game about flowers and a magical greenhouse of your own.' },
    description: { ru: 'Цветочный сад с волшебной теплицей и коллекцией объёмных моделей растений. Для игры подготовлены десятки видов и вариантов цветов, а интерфейс адаптирован для мобильных устройств.', en: 'A flower garden with a magical greenhouse and a collection of 3D plant models. Dozens of flower types and variants accompany an interface adapted for mobile devices.' },
    stack: '3D, Blender, WebGL.', images: newImages('flower-garden', 6), previewImage: image('new/flower-garden/01.webp'),
  },
  {
    id: 'eat-jelly', name: { ru: 'Eat Jellys — Скушай желе', en: 'Eat Jellys' }, category: '3D Game / Godot',
    summary: { ru: 'Желейная арена, на которой нужно расти и поглощать соперников.', en: 'A jelly arena where players grow and consume smaller opponents.' },
    description: { ru: '3D-арена: собирайте массу, поглощайте меньших соперников, разделяйтесь и открывайте новые образы.', en: 'A 3D arena game: collect mass, consume smaller opponents, split and unlock new skins.' },
    stack: 'Godot, GDScript, 3D.', images: newImages('eat-jelly', 5), previewImage: image('new/eat-jelly/01.webp'),
  },
  {
    id: 'stormwars', trailerUrl: 'https://t.me/tootaken_dev/106', name: { ru: 'STORMWARS', en: 'STORMWARS' }, category: '3D WebGL Game / Godot',
    summary: { ru: 'Браузерная королевская битва со строительством и исследованием карты.', en: 'A browser battle royale with building and map exploration.' },
    description: { ru: '3D-королевская битва для браузера: высадка на карту, сбор ресурсов, строительство и сражения с ботами. В игре есть шкафчик, прогрессия и адаптация управления для телефона.', en: 'A 3D browser battle royale featuring a drop onto the map, resource gathering, building and battles against AI opponents. Includes a locker, progression and mobile controls.' },
    stack: 'Godot, GDScript, WebGL, Blender.', images: newImages('stormwars', 11), previewImage: image('new/stormwars/01.webp'),
  },
  {
    id: 'ponyta', name: { ru: 'Понято', en: 'Понято' }, category: 'Education / Web Service',
    summary: { ru: 'Сервис для изучения английского и подготовки к Duolingo English Test.', en: 'A service for learning English and practicing for the Duolingo English Test.' },
    description: { ru: 'Русскоязычный курс английского от Pre-A1 до C2 с практикой чтения, словарём и тренажёрами для Duolingo English Test.', en: 'A Russian-language English course from Pre-A1 to C2, with reading practice, vocabulary and exercises for the Duolingo English Test.' },
    stack: 'Web, education, interactive exercises.', images: newImages('ponyato', 4), previewImage: image('new/ponyato/01.webp'),
  },
  {
    id: 'school-horror',
    name: { ru: '3D Хоррор: Ночная смена в школе', en: '3D Horror: School Night Shift' },
    category: '3D WebGL Game / Unity 6',
    summary: { ru: 'Атмосферный 3D-хоррор от первого лица с сюжетом, 10 миссиями и 3 концовками.', en: 'Atmospheric first-person 3D horror game with narrative, 10 missions, and 3 endings.' },
    description: { ru: 'Сюжетный 3D-хоррор от первого лица для ПК и мобильных устройств под платформу WebGL / Яндекс Игры. Игрок исследует заброшенную школу и выполняет поручения охранника Васи. Реализовано 10 сюжетных миссий, инвентарь, интерактивные предметы, система оружия, враги с AI, облачные сохранения и 3 финальные концовки.', en: 'First-person story-driven 3D horror game built for PC & Mobile WebGL (Yandex Games). Players explore an abandoned school completing 10 narrative quests for guard Vasya. Features item inventory, weapons, AI enemies, cloud saves, and 3 distinct storyline endings.' },
    stack: 'Unity 6.3 LTS (URP 17.3), C#, PluginYG2 SDK, WebGL.',
    images: projectImageSets[1],
    previewImage: image('3dgameschool — 2026-10-03 в 18.13.31.png'),
  },
  {
    id: 'wxoao-browser',
    name: { ru: 'wxoaoBrowser — Браузер для Apple Watch', en: 'wxoaoBrowser — Apple Watch Browser' },
    category: 'watchOS App / Swift',
    summary: { ru: 'Полноценный и быстрый автономный веб-браузер для смарт-часов Apple Watch.', en: 'Native, standalone full-featured web browser designed for Apple Watch.' },
    description: { ru: 'Нативное мобильное приложение под watchOS, позволяющее с комфортом серфить интернет прямо с экрана Apple Watch. Специально адаптированный UI/UX под компактный дисплей, оптимизированная загрузка страниц и управление вкладками.', en: 'Native watchOS app enabling full web browsing functionality directly on Apple Watch screens. Features UI/UX tailored for compact displays, fast page rendering, and seamless interaction.' },
    stack: 'Swift, SwiftUI, WebKit, watchOS SDK.',
    images: projectImageSets[2],
    previewImage: image('browser4.png'),
  },
  {
    id: 'cute-cats-merge',
    url: 'https://yandex.ru/games/app/sliianie-milykh-kotikov-547369?utm_source=app_page',
    name: { ru: 'Слияние Милых Котиков', en: 'Cute Cats Merge' },
    category: 'HTML5 Casual / Yandex Games',
    summary: { ru: 'Головоломка с реалистичной физикой столкновений и коллекцией из 35 котиков.', en: 'Physics-based merge puzzle game featuring 35 collectible unique cats.' },
    description: { ru: 'Казуальная HTML5-игра с механиками Suika и физическим движком Matter.js. Цепочка эволюции из 35 уникальных котов, динамический спавн, галерея коллекций, магазин фонов и кастомизация, таблицы лидеров и облачная синхронизация.', en: 'Casual HTML5 puzzle game powered by Matter.js physics. Includes a 35-cat evolution chain, collection gallery, background store, leaderboard integration, and cloud state saves via Yandex Games SDK.' },
    stack: 'HTML5, JavaScript, Matter.js, Web Audio API, Yandex Games SDK.',
    images: projectImageSets[3],
    previewImage: image('kotiki1.jpg'),
  },
  {
    id: 'stranger-things-cinema',
    name: { ru: 'ОСД Кинотеатр — Telegram Mini App', en: 'Stranger Things Telegram Cinema' },
    category: 'Telegram Mini App / Viral Product',
    summary: { ru: 'Виральный Telegram-сервис с 6 000+ пользователей, привлеченных без бюджета на рекламу.', en: 'Viral Telegram Mini App that reached 6,000+ organic users with zero ad spend.' },
    description: { ru: 'Специализированный онлайн-кинотеатр внутри Telegram с каталогом серий, адаптивным видеоплеером и таймером обратного отсчета до премьер. Проект показал взрывной органический рост, собрав аудиторию в 6 000+ человек благодаря продуманному UX и шерингу.', en: 'Feature-rich online cinema built inside Telegram Web Apps framework. Includes structured season catalog, integrated video player, and countdown timers. Achieved viral organic growth reaching 6,000+ users without advertising expenditure.' },
    stack: 'Telegram Web Apps API, JavaScript, Node.js, Express, Nginx.',
    images: projectImageSets[4],
    previewImage: image('osdkino1.jpg'),
  },
  {
    id: 'max-movie-universe',
    url: 'https://max.ru/se13781011_bot',
    name: { ru: 'MAX Кино — Витрина Фильмов', en: 'MAX Movie Universe' },
    category: 'Mini App / Web Service',
    summary: { ru: 'Агрегатор кино с автоматическим обновлением каталога через Kinopoisk API.', en: 'Automated movie discovery platform powered by Kinopoisk API integration.' },
    description: { ru: 'Веб-сервис и Mini App на платформе MAX для удобного поиска и выбора фильмов. Автоматический парсинг метаданных, фильтрация по жанрам, годам и рейтингу, система кэширования и ссылки на легальные онлайн-кинотеатры.', en: 'Mini App and web showcase for movie streaming on the MAX platform. Features automated metadata indexing via API, dynamic filtering, caching, and direct routing to official streaming services.' },
    stack: 'Node.js, Express, SQLite, MAX Bridge API, PM2, Nginx.',
    images: projectImageSets[5],
    previewImage: image('maxkino1.png'),
  },
].sort((a, b) => {
  const order = ['bubble-guys', 'eat-jelly', 'break-and-steal-egg', 'flower-garden', 'apple-side', 'stormwars', 'ponyta', 'school-horror', 'wxoao-browser', 'max-movie-universe', 'cute-cats-merge', 'phone-clicker', 'stranger-things-cinema'];
  return order.indexOf(a.id) - order.indexOf(b.id);
});
