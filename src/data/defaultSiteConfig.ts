import type {
  BenefitItem,
  CatalogData,
  CategoryMeta,
  DeliveryConfig,
  FooterConfig,
  HeaderConfig,
  HeroConfig,
  InstallmentConfig,
  SeoConfig,
} from '../types/catalog';

export const DEFAULT_CATEGORIES: CategoryMeta[] = [
  {
    id: 'greenhouses',
    path: '/teplicy',
    navLabel: 'Теплицы',
    title: 'Парники и теплицы из поликарбоната',
    cardDesc: '6 проверенных моделей шириной от 3 до 4 м с шагом дуг 1 м и 0,67 м.',
    priceLabel: 'от 600 руб.',
    subtitle:
      'Цельные оцинкованные дуги с защитой внутри и снаружи, две двери и две форточки в комплекте. Выбирайте длину в карточке и сразу смотрите график рассрочки.',
    image: '/images/products/tm-cat-greenhouses.jpg',
    spanWide: true,
    visible: true,
    showInstallment: true,
    showInstallation: true,
  },
  {
    id: 'polycarbonate',
    path: '/polikarbonat',
    navLabel: 'Поликарбонат',
    title: 'Сотовый поликарбонат от 4 до 10 мм',
    cardDesc: 'Белорусский лист с защитой от ультрафиолета, 12 оттенков на выбор.',
    priceLabel: 'от 90 руб.',
    subtitle:
      'Стандартные листы 2,10 x 6 м и усиленные 2,10 x 12 м под заказ. Переключайте толщину и цвет прямо в каталоге.',
    image: '/images/products/tm-pc-skarb.jpg',
    visible: true,
  },
  {
    id: 'frames',
    path: '/karkasy',
    navLabel: 'Каркасы и дуги',
    title: 'Оцинкованные каркасы, дуги и перемычки',
    cardDesc: 'Труба 20x20 и 40x20 мм, цельногнутые дуги и стяжки поштучно.',
    priceLabel: 'от 10 руб.',
    subtitle:
      'Надежные основания с двойной оцинковкой для сборки новой конструкции или усиления действующей теплицы на участке.',
    image: '/images/products/tm-fr-fermer.jpg',
    visible: true,
    showInstallment: true,
  },
  {
    id: 'monolit',
    path: '/monolit',
    navLabel: 'Монолитный',
    title: 'Профилированный монолитный поликарбонат',
    cardDesc: 'Кровельные листы Greca, Sinus, МП-20 и Сэлмакс для козырьков и навесов.',
    priceLabel: 'от 55 руб.',
    subtitle:
      'Трапеция Greca, волна Sinus, профиль МП-20 и усиленный монолит Сэлмакс. Бесплатная доставка по 4 областям при заказе от 5 листов.',
    image: '/images/products/815013954832-profilirovannii-monolitnii-polikarb.jpg',
    visible: true,
  },
  {
    id: 'besedki',
    path: '/besedki',
    navLabel: 'Беседки',
    title: 'Дачные беседки на оцинкованном каркасе',
    cardDesc: '13 вариантов со скамьями из сухой доски и крышей из поликарбоната.',
    priceLabel: 'от 570 руб.',
    subtitle:
      'Профильная сварная труба 40x20x1,2 мм на болтовом соединении, шлифованная обрезная доска и цветной поликарбонат от 4 до 10 мм.',
    image: '/images/products/434847825412-besedka-pion-prostor.jpg',
    spanWide: true,
    visible: true,
    showInstallment: true,
    showInstallation: true,
  },
];

export const DEFAULT_HERO: HeroConfig = {
  badgeText: 'Теплицы-маркет · г. Могилев, ул. Островского, 64',
  title: 'Надежные теплицы, каркасы и поликарбонат с доставкой на участок',
  subtitle:
    'Готовые оцинкованные теплицы от 600 руб., белорусский поликарбонат от 4 до 10 мм, дуги и садовые беседки. Оплата после доставки на адрес или в рассрочку 0% на 3 месяца.',
  primaryCtaText: 'Перейти в каталог',
  secondaryCtaText: 'Рассчитать рассрочку 0%',
  heroImage: '/images/products/tm-hero-greenhouse.jpg',
  overlayTitle: 'Оплата после доставки на адрес или рассрочка 0%',
  overlaySubtitle: '50% после доставки на адрес, остаток двумя частями без банка',
  overlayButtonText: 'Подобрать под участок',
  stats: [
    { value: 'от 600 руб.', label: 'Длина 4, 6, 8 и 10 м' },
    { value: '50 / 25 / 25%', label: 'Рассрочка 0% на 3 мес.' },
    { value: '4 области', label: 'Бесплатная доставка' },
  ],
};

export const DEFAULT_BENEFITS: BenefitItem[] = [
  {
    title: 'Доставка в 4 области РБ',
    text: 'Развозим заказы транспортом компании по Могилевской, Минской, Гомельской и Витебской областям.',
  },
  {
    title: 'Оплата после доставки на адрес',
    text: 'Расчет наличными или в рассрочку проходит только после доставки на адрес и осмотра комплектации.',
  },
  {
    title: 'Рассрочка 0% напрямую',
    text: 'Половина суммы после доставки на адрес, затем по 25% через 30 и 60 дней без справок о доходах и банковских комиссий.',
  },
  {
    title: 'Двойное цинкование',
    text: 'Цельные дуги из профильной трубы 20x20 и 40x20 мм надежно защищены от ржавчины внутри и снаружи.',
  },
];

export const DEFAULT_INSTALLMENT: InstallmentConfig = {
  badgeText: 'Честная рассрочка без банка',
  title: 'График оплаты 50 / 25 / 25 под 0%',
  subtitle:
    'Выберите модель теплицы или беседки, а калькулятор сразу покажет суммы трех платежей.',
  step1Title: 'После доставки на адрес: 50%',
  step1Text:
    'После доставки на адрес проверяете каркас, поликарбонат и фурнитуру, затем вносите первый платеж.',
  step2Title: 'Второй месяц: 25%',
  step2Text:
    'Через 30 дней оплачиваете половину остатка напрямую по договору, без визита в банк и переплат.',
  step3Title: 'Третий месяц: 25%',
  step3Text: 'Финальный взнос через 60 дней. Общая сумма полностью совпадает с базовой ценой в каталоге.',
};

export const DEFAULT_DELIVERY: DeliveryConfig = {
  badgeText: 'Условия доставки и расчета',
  title: 'Бесплатная доставка по 4 областям',
  subtitle:
    'Доставляем теплицы, каркасы, сотовый поликарбонат и беседки по Могилевской, Минской, Гомельской и Витебской областям. Монолитные профилированные листы привозим бесплатно от 5 штук.',
  card1Title: 'Оплата после доставки на адрес',
  card1Text:
    'При заказе по телефону предоплата не нужна: оплата после доставки на адрес и проверки комплекта.',
  card2Title: 'Рассрочка 0% на 3 месяца без справок',
  card2Text:
    'Оплата после доставки на адрес: 50% сразу, по 25% во второй и третий месяц. Никаких скрытых процентов.',
};

export const DEFAULT_HEADER: HeaderConfig = {
  topBadgeText: 'Доставка: 4 области РБ',
  topScheduleText: 'г. Могилев, ул. Островского, 64 · ежедневно с 9:00 до 21:00',
  navLinks: [
    { to: '/teplicy', label: 'Теплицы', visible: true },
    { to: '/karkasy', label: 'Каркасы и дуги', visible: true },
    { to: '/polikarbonat', label: 'Поликарбонат', visible: true },
    { to: '/monolit', label: 'Монолитный', visible: true },
    { to: '/besedki', label: 'Беседки', visible: true },
    { to: '/komplektuyushchie', label: 'Комплектующие', visible: true },
    { to: '/rassrochka', label: 'Рассрочка 0%', visible: true },
  ],
};

export const DEFAULT_FOOTER: FooterConfig = {
  aboutText:
    'Интернет-магазин «Теплицы-маркет»: продажа и доставка теплиц, каркасов, сотового и монолитного поликарбоната, беседок и доборных профилей по 4 областям Беларуси.',
  copyrightText: 'Теплицы-маркет. Оплата после доставки на адрес.',
  deliveryNote: 'Бесплатная доставка по Могилевской, Минской, Гомельской и Витебской областям.',
};

export const DEFAULT_SEO: SeoConfig = {
  homeTitle: 'Теплицы из поликарбоната, каркасы и беседки | Теплицы-маркет',
  homeDescription:
    'Интернет-витрина Теплицы-маркет: оцинкованные теплицы от 600 руб., сотовый и профилированный поликарбонат, дуги и садовые беседки. Бесплатная доставка по 4 областям и рассрочка 0%.',
  keywords:
    'теплицы-маркет, купить теплицу могилев, теплицы из поликарбоната рассрочка, сотовый поликарбонат цена, беседки садовые беларусь',
  ogTitle: 'Теплицы-маркет: теплицы, каркасы и поликарбонат с доставкой',
  ogDescription:
    'Оцинкованные теплицы от 600 руб., сотовый поликарбонат от 90 руб., беседки и комплектующие. Оплата после доставки на адрес.',
  ogImage: '/images/products/tm-hero-greenhouse.jpg',
};

export function mergeCatalogWithDefaults(raw: Partial<CatalogData>): CatalogData {
  return {
    updatedAt: raw.updatedAt ?? new Date().toISOString().slice(0, 10),
    leadSettings: {
      email: raw.leadSettings?.email || 'nikoliss@mail.ru',
    },
    company: {
      brandName: raw.company?.brandName || 'Теплицы-маркет',
      phones: raw.company?.phones?.length
        ? raw.company.phones
        : ['+375 (29) 160-68-46', '+375 (25) 905-72-18', '+375 (29) 846-65-65'],
      workingHours: raw.company?.workingHours || 'с 9:00 до 21:00 ежедневно',
      address: raw.company?.address || 'г. Могилев, ул. Островского, 64',
      unp: raw.company?.unp || '791383026',
      iban: raw.company?.iban || 'BY77ALFA30132G51780010270000',
      bankName: raw.company?.bankName || 'ЗАО «Альфа-Банк»',
      bic: raw.company?.bic || 'ALFABY2X',
      viberUrl: raw.company?.viberUrl || 'viber://chat?number=%2B375259057218',
      viberPhone: raw.company?.viberPhone || '+375 (25) 905-72-18',
      instagramUrl: raw.company?.instagramUrl || 'https://www.instagram.com/borikov.nikolay',
      tiktokUrl: raw.company?.tiktokUrl || 'https://www.tiktok.com/@tepliza123?_r=1',
      legalNameHint: raw.company?.legalNameHint || 'Реквизиты: УНП 791383026',
    },
    categories: raw.categories?.length ? raw.categories : DEFAULT_CATEGORIES,
    hero: { ...DEFAULT_HERO, ...(raw.hero ?? {}) },
    benefits: raw.benefits?.length ? raw.benefits : DEFAULT_BENEFITS,
    installment: { ...DEFAULT_INSTALLMENT, ...(raw.installment ?? {}) },
    delivery: { ...DEFAULT_DELIVERY, ...(raw.delivery ?? {}) },
    header: {
      topBadgeText: raw.header?.topBadgeText ?? DEFAULT_HEADER.topBadgeText,
      topScheduleText: raw.header?.topScheduleText ?? DEFAULT_HEADER.topScheduleText,
      navLinks: raw.header?.navLinks?.length ? raw.header.navLinks : DEFAULT_HEADER.navLinks,
    },
    footer: { ...DEFAULT_FOOTER, ...(raw.footer ?? {}) },
    seo: { ...DEFAULT_SEO, ...(raw.seo ?? {}) },
    products: (raw.products ?? []).map((p) => ({
      ...p,
      visible: p.visible ?? true,
    })),
    accessories: (raw.accessories ?? []).map((a) => ({
      ...a,
      visible: a.visible ?? true,
    })),
  };
}
