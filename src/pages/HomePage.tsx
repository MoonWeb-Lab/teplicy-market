import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CalendarClock, CheckCircle2, Layers, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import {
  DEFAULT_BENEFITS,
  DEFAULT_CATEGORIES,
  DEFAULT_HERO,
  DEFAULT_SEO,
} from '../data/defaultSiteConfig';
import { SPRING_SNAPPY } from '../lib/motion';
import { CallbackInlineBanner } from '../components/CallbackInlineBanner';
import { DeliverySection } from '../components/DeliverySection';
import { FaqSection } from '../components/FaqSection';
import { InstallationTable } from '../components/InstallationTable';
import { InstallmentCalculator } from '../components/InstallmentCalculator';
import { ProductCard } from '../components/ProductCard';
import { SeoHead } from '../components/SeoHead';
import { assetUrl } from '../utils/assetUrl';

const BENEFIT_ICONS = [Truck, ShieldCheck, CalendarClock, Layers];

const HERO_CONTAINER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const HERO_ITEM = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: SPRING_SNAPPY },
};

const FALLBACK_HERO_IMAGES = [
  '/images/products/tm-hero-greenhouse.jpg',
  '/images/products/tm-gh-standart.jpg',
  '/images/products/tm-gh-prestizh.jpg',
];

export function HomePage() {
  const { catalog, openOrderModal } = useCatalog();
  const [fallbackIdx, setFallbackIdx] = useState(0);
  const [useFallbackHero, setUseFallbackHero] = useState(false);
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

  const categoryCards = [
    ...rawCategories.map((c) => ({
      to: c.path || `/katalog/${c.id}`,
      title: c.title,
      desc: c.cardDesc,
      price: c.priceLabel,
      image: c.image,
      span: c.spanWide ? 'lg:col-span-2' : '',
    })),
    {
      to: '/komplektuyushchie',
      title: 'Комплектующие для монтажа',
      desc: 'Соединительные и торцевые профили, термошайбы, ленты и саморезы.',
      price: visibleAccessoriesCount ? `${visibleAccessoriesCount} позиций` : '15 позиций',
      image: '/images/accessories/acc-1.jpg',
      span: '',
    },
  ];

  const greenhouses =
    catalog?.products.filter((p) => p.category === 'greenhouses' && p.visible !== false) ?? [];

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

      <section className="relative overflow-hidden border-b border-[#1E293B] bg-[#0F172A] pb-8 pt-6 text-white sm:pb-14 sm:pt-10 lg:pb-16 lg:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-6 sm:gap-9 lg:grid-cols-12 lg:gap-10">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#334155] bg-[#1E293B] p-2 shadow-2xl sm:p-2.5">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={assetUrl(activeHeroSrc)}
                    alt={hero.title}
                    width={1200}
                    height={900}
                    loading="eager"
                    decoding="async"
                    onError={() => {
                      if (!useFallbackHero) {
                        setUseFallbackHero(true);
                      } else {
                        setFallbackIdx((i) => (i < FALLBACK_HERO_IMAGES.length - 1 ? i + 1 : i));
                      }
                    }}
                    className="aspect-[4/3] w-full bg-[#0F172A] object-cover"
                  />
                </div>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl bg-white px-3.5 py-3 text-[#0F172A] sm:px-4">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0D9488]" aria-hidden="true" />
                    <div>
                      <p className="font-display text-sm font-bold leading-snug text-[#0F172A]">
                        {hero.overlayTitle}
                      </p>
                      <p className="text-xs text-[#475569]">{hero.overlaySubtitle}</p>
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
                    className="w-full cursor-pointer rounded-xl bg-[#0D9488] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0F766E] sm:w-auto"
                  >
                    {hero.overlayButtonText}
                  </button>
                </div>
              </div>
            </div>

            <motion.div
              variants={reduceMotion ? undefined : HERO_CONTAINER}
              initial={reduceMotion ? false : 'hidden'}
              animate="visible"
              className="order-1 lg:order-2 lg:col-span-6"
            >
              <motion.span
                variants={reduceMotion ? undefined : HERO_ITEM}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0D9488]/40 bg-[#0D9488]/20 px-3 py-1 text-[11px] font-semibold text-[#5EEAD4] sm:text-xs"
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {hero.badgeText}
              </motion.span>
              <motion.h1
                variants={reduceMotion ? undefined : HERO_ITEM}
                className="font-display mt-3 text-2xl font-extrabold leading-[1.12] tracking-tight text-white sm:mt-4 sm:text-[44px]"
              >
                {hero.title}
              </motion.h1>
              <motion.p
                variants={reduceMotion ? undefined : HERO_ITEM}
                className="mt-3 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:mt-4 sm:text-lg"
              >
                {hero.subtitle}
              </motion.p>

              <motion.div
                variants={reduceMotion ? undefined : HERO_ITEM}
                className="mt-5 flex flex-wrap gap-2.5 sm:mt-6 sm:gap-3"
              >
                <a
                  href="#catalog"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D97706] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-transform duration-150 hover:bg-[#B45309] active:scale-[0.98] sm:px-6 sm:py-3.5"
                >
                  <span>{hero.primaryCtaText}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#rassrochka"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#334155] bg-[#1E293B] px-4 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#0D9488] hover:bg-[#0D9488] active:scale-[0.98] sm:px-5 sm:py-3.5"
                >
                  <span>{hero.secondaryCtaText}</span>
                </a>
              </motion.div>

              <motion.div
                variants={reduceMotion ? undefined : HERO_ITEM}
                className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-[#334155] bg-[#1E293B] p-3.5 sm:mt-7 sm:grid-cols-3 sm:gap-4 sm:p-4"
              >
                {(hero.stats ?? DEFAULT_HERO.stats).map((stat, idx) => (
                  <div key={stat.label} className={idx === 2 ? 'col-span-2 sm:col-span-1' : ''}>
                    <p
                      className={`font-display text-lg font-extrabold tabular-nums sm:text-xl ${
                        idx === 2 ? 'text-[#5EEAD4]' : 'text-white'
                      }`}
                    >
                      {stat.value}
                    </p>
                    <p className="text-xs text-[#94A3B8]">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-6 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {benefits.map((b, i) => {
              const Icon = BENEFIT_ICONS[i % BENEFIT_ICONS.length];
              return (
                <div
                  key={`${b.title}-${i}`}
                  className="rounded-2xl border border-[#CBD5E1] border-t-4 border-t-[#0D9488] bg-white p-4 shadow-2xs transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-sm sm:p-5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#CCFBF1] text-[#0D9488] sm:h-10 sm:w-10">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-display text-xs font-extrabold text-[#94A39B] tabular-nums">
                      0{i + 1}
                    </span>
                  </div>
                  <h2 className="font-display mt-3 text-base font-bold text-[#0F172A]">
                    {b.title}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-[#475569]">{b.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="catalog" className="scroll-mt-24 py-7 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end sm:gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                Ассортимент Теплицы-маркет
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
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D9488] hover:underline"
            >
              <span>Смотреть весь каталог теплиц</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {categoryCards.map((cat) => (
              <div key={cat.to} className={cat.span}>
                <Link
                  to={cat.to}
                  className="group relative flex h-full min-h-[180px] flex-col justify-end overflow-hidden rounded-3xl border border-[#223F33] bg-[#0F172A] p-5 text-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5 sm:min-h-[215px] sm:p-6"
                >
                  <img
                    src={assetUrl(cat.image)}
                    alt={cat.title}
                    width={800}
                    height={500}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#091812]/95 via-[#091812]/45 to-transparent" />
                  <div className="relative z-10 flex items-end justify-between gap-4">
                    <div>
                      <span className="inline-block rounded-lg bg-[#0D9488] px-2.5 py-0.5 text-xs font-semibold text-white tabular-nums">
                        {cat.price}
                      </span>
                      <h3 className="font-display mt-2 text-lg font-bold sm:text-xl">{cat.title}</h3>
                      <p className="mt-1 max-w-md text-xs leading-relaxed text-[#D8E5DF] sm:text-sm">
                        {cat.desc}
                      </p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-colors group-hover:bg-[#D97706]">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="featured-greenhouses" className="scroll-mt-24 py-7 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end sm:gap-3">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                Популярные теплицы под любой участок
              </h2>
              <p className="mt-1 text-sm text-[#475569]">
                Выбирайте нужную длину 4, 6, 8 или 10 м прямо в карточке — стоимость пересчитывается сразу.
              </p>
            </div>
            <Link
              to="/teplicy"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D9488] hover:underline"
            >
              <span>Таблица сборки и все модели</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-5 grid gap-4 sm:mt-8 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {greenhouses.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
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
