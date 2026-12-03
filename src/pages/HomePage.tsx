import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CalendarClock, CheckCircle2, Layers, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import {
  DEFAULT_BENEFITS,
  DEFAULT_CATEGORIES,
  DEFAULT_HERO,
  DEFAULT_SEO,
} from '../data/defaultSiteConfig';
import { SPRING_SNAPPY, STAGGER_CONTAINER, STAGGER_ITEM } from '../lib/motion';
import { CallbackInlineBanner } from '../components/CallbackInlineBanner';
import { DeliverySection } from '../components/DeliverySection';
import { FaqSection } from '../components/FaqSection';
import { InstallationTable } from '../components/InstallationTable';
import { InstallmentCalculator } from '../components/InstallmentCalculator';
import { ProductCard } from '../components/ProductCard';
import { SeoHead } from '../components/SeoHead';
import { assetUrl } from '../utils/assetUrl';

const BENEFIT_ICONS = [Truck, ShieldCheck, CalendarClock, Layers];

const FALLBACK_HERO_IMAGES = [
  '/images/products/tm-hero-greenhouse.jpg',
  '/images/products/tm-gh-standart.jpg',
  '/images/products/tsarskaya-35m-new.jpg',
];

const SHOWCASE_TABS = [
  { id: 'greenhouses', label: 'Теплицы', route: '/teplicy' },
  { id: 'frames', label: 'Каркасы и дуги', route: '/karkasy' },
  { id: 'polycarbonate', label: 'Поликарбонат', route: '/polikarbonat' },
  { id: 'besedki', label: 'Беседки', route: '/besedki' },
] as const;

export function HomePage() {
  const { catalog, openOrderModal } = useCatalog();
  const [fallbackIdx, setFallbackIdx] = useState(0);
  const [useFallbackHero, setUseFallbackHero] = useState(false);
  const [activeShowcaseTab, setActiveShowcaseTab] = useState<string>('greenhouses');
  const reduceMotion = useReducedMotion();

  const hero = catalog?.hero ?? DEFAULT_HERO;
  const benefits = catalog?.benefits ?? DEFAULT_BENEFITS;
  const seo = catalog?.seo ?? DEFAULT_SEO;
  const rawCategories = (catalog?.categories ?? DEFAULT_CATEGORIES).filter(
    (c) => c.visible !== false
  );

  const visibleAccessoriesCount = (catalog?.accessories ?? []).filter(
    (a) => a.visible !== false
  ).length;

  const categoryDirectory = [
    ...rawCategories.map((c) => ({
      to: c.path || `/katalog/${c.id}`,
      title: c.title,
      desc: c.cardDesc,
      price: c.priceLabel,
      image: c.image,
    })),
    {
      to: '/komplektuyushchie',
      title: 'Комплектующие для монтажа',
      desc: 'Соединительные и торцевые профили, термошайбы, ленты и саморезы.',
      price: visibleAccessoriesCount ? `${visibleAccessoriesCount} позиций` : '15 позиций',
      image: '/images/accessories/acc-1.jpg',
    },
  ];

  const activeProducts =
    catalog?.products.filter(
      (p) => p.category === activeShowcaseTab && p.visible !== false
    ) ?? [];
  const activeTabMeta = SHOWCASE_TABS.find((t) => t.id === activeShowcaseTab) ?? SHOWCASE_TABS[0];

  const activeHeroSrc = useFallbackHero
    ? FALLBACK_HERO_IMAGES[fallbackIdx]
    : hero.heroImage || FALLBACK_HERO_IMAGES[0];

  return (
    <>
      <SeoHead
        title={seo.homeTitle}
        description={seo.homeDescription}
        keywords={seo.keywords}
        ogTitle={seo.ogTitle}
        ogDescription={seo.ogDescription}
        ogImage={seo.ogImage}
        canonicalPath="/"
      />

      {/* Light Editorial Split Showroom Hero */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white pb-10 pt-6 sm:pb-14 sm:pt-10 lg:pb-16 lg:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left column: Clear hierarchy, CTAs, ledger stats */}
            <motion.div
              variants={reduceMotion ? undefined : STAGGER_CONTAINER}
              initial={reduceMotion ? false : 'hidden'}
              animate="visible"
              className="order-1 lg:col-span-6"
            >
              <motion.span
                variants={reduceMotion ? undefined : STAGGER_ITEM}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#A5F3FC] bg-[#ECFEFF] px-3 py-1 text-[11px] font-bold text-[#0E7490] sm:text-xs"
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {hero.badgeText}
              </motion.span>
              <motion.h1
                variants={reduceMotion ? undefined : STAGGER_ITEM}
                className="font-display mt-3.5 text-2xl font-extrabold leading-[1.12] tracking-tight text-[#0F172A] sm:mt-4 sm:text-[42px]"
              >
                {hero.title}
              </motion.h1>
              <motion.p
                variants={reduceMotion ? undefined : STAGGER_ITEM}
                className="mt-3 max-w-xl text-sm leading-relaxed text-[#475569] sm:mt-4 sm:text-base"
              >
                {hero.subtitle}
              </motion.p>

              <motion.div
                variants={reduceMotion ? undefined : STAGGER_ITEM}
                className="mt-6 flex flex-wrap gap-3"
              >
                <a
                  href="#catalog"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D97706] px-5 py-3 text-sm font-bold text-white shadow-xs transition-all duration-150 hover:bg-[#B45309] active:scale-[0.98] sm:px-6 sm:py-3.5"
                >
                  <span>{hero.primaryCtaText}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#rassrochka"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm font-bold text-[#0F172A] transition-colors duration-150 hover:border-[#0E7490] hover:bg-[#ECFEFF] hover:text-[#0E7490] active:scale-[0.98] sm:px-5 sm:py-3.5"
                >
                  <span>{hero.secondaryCtaText}</span>
                </a>
              </motion.div>

              <motion.div
                variants={reduceMotion ? undefined : STAGGER_ITEM}
                className="mt-7 grid grid-cols-2 gap-4 border-t border-[#E2E8F0] pt-5 sm:grid-cols-3"
              >
                {(hero.stats ?? DEFAULT_HERO.stats).map((stat, idx) => (
                  <div key={stat.label} className={idx === 2 ? 'col-span-2 sm:col-span-1' : ''}>
                    <p
                      className={`font-display text-lg font-extrabold tabular-nums sm:text-xl ${
                        idx === 2 ? 'text-[#0E7490]' : 'text-[#0F172A]'
                      }`}
                    >
                      {stat.value}
                    </p>
                    <p className="text-xs font-medium text-[#64748B]">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right column: Dark Steel showcase photo box */}
            <div className="order-2 lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#1E293B] bg-[#0F172A] p-2.5 shadow-xl sm:p-3">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={assetUrl(activeHeroSrc)}
                    alt={hero.title}
                    width={1200}
                    height={900}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    onError={() => {
                      if (!useFallbackHero) {
                        setUseFallbackHero(true);
                      } else {
                        setFallbackIdx((i) => (i < FALLBACK_HERO_IMAGES.length - 1 ? i + 1 : i));
                      }
                    }}
                    className="aspect-[4/3] w-full bg-[#1E293B] object-cover"
                  />
                </div>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl bg-[#1E293B] px-4 py-3 text-white">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                    <div>
                      <p className="font-display text-sm font-bold leading-snug text-white">
                        {hero.overlayTitle}
                      </p>
                      <p className="text-xs text-[#94A3B8]">{hero.overlaySubtitle}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openOrderModal({
                        productTitle: 'Консультация по выбору теплицы',
                        variantLabel: 'Бесплатный подбор под участок',
                        price: null,
                        isInstallment: false,
                      })
                    }
                    className="w-full cursor-pointer rounded-xl bg-[#0E7490] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#22D3EE] hover:text-[#0F172A] sm:w-auto"
                  >
                    {hero.overlayButtonText}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Architectural Standards Strip (replaces white icon boxes) */}
      <section className="border-b border-[#1E293B] bg-[#0F172A] py-7 text-white sm:py-9">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid divide-y divide-[#1E293B] sm:grid-cols-2 sm:gap-6 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {benefits.map((b, i) => {
              const Icon = BENEFIT_ICONS[i % BENEFIT_ICONS.length];
              return (
                <div key={`${b.title}-${i}`} className="py-4 sm:py-0 lg:px-5 first:lg:pl-0 last:lg:pr-0">
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0E7490]/25 text-[#22D3EE]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-display text-xs font-extrabold text-[#64748B] tabular-nums">
                      0{i + 1}
                    </span>
                  </div>
                  <h2 className="font-display mt-3 text-base font-bold text-white">
                    {b.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8] sm:text-sm">{b.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Compact Directory Index Cards */}
      <section id="catalog" className="scroll-mt-24 bg-[#F8FAFC] py-9 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end sm:gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0E7490]">
                Каталог магазина
              </span>
              <h2 className="font-display mt-1 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                Направления каталога
              </h2>
              <p className="mt-1 text-sm text-[#475569]">
                Готовые теплицы, усиленные каркасы и дуги, поликарбонат, беседки и фурнитура.
              </p>
            </div>
            <Link
              to="/teplicy"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0E7490] hover:underline"
            >
              <span>Открыть все теплицы</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {categoryDirectory.map((cat) => (
              <Link
                key={cat.to}
                to={cat.to}
                className="group flex items-center gap-4 rounded-2xl border border-[#CBD5E1] bg-white p-3.5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E7490] hover:shadow-md"
              >
                <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-[#F1F5F9]">
                  <img
                    src={assetUrl(cat.image)}
                    alt={cat.title}
                    width={192}
                    height={160}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-block rounded-full bg-[#ECFEFF] px-2.5 py-0.5 text-[11px] font-bold text-[#0E7490] tabular-nums">
                      {cat.price}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0E7490]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display mt-1.5 text-sm font-extrabold leading-snug text-[#0F172A] sm:text-base">
                    {cat.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#64748B]">
                    {cat.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Tabbed Product Showcase */}
      <section id="featured-greenhouses" className="scroll-mt-24 bg-[#F8FAFC] pb-10 pt-2 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-5 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                Популярные модели в наличии
              </h2>
              <p className="mt-1 text-sm text-[#475569]">
                Переключайте длину или толщину прямо в карточке, итоговая цена и первый взнос пересчитываются сразу.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 rounded-2xl border border-[#E2E8F0] bg-white p-1.5">
              {SHOWCASE_TABS.map((tab) => {
                const active = tab.id === activeShowcaseTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveShowcaseTab(tab.id)}
                    className={`relative cursor-pointer rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                      active ? 'text-white' : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="homeCatalogTab"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-xl bg-[#0F172A]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeShowcaseTab}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              {activeProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex justify-center">
            <Link
              to={activeTabMeta.route}
              className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-bold text-[#0F172A] transition-colors hover:border-[#0E7490] hover:text-[#0E7490]"
            >
              <span>Все позиции раздела «{activeTabMeta.label}»</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <InstallmentCalculator />
      <InstallationTable />
      <DeliverySection />
      <CallbackInlineBanner />
      <FaqSection />
    </>
  );
}
