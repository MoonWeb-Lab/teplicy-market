import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowRight, Search, ShieldCheck, Truck } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { DEFAULT_CATEGORIES } from '../data/defaultSiteConfig';
import type { CategoryId } from '../types/catalog';
import { CallbackInlineBanner } from '../components/CallbackInlineBanner';
import { DeliverySection } from '../components/DeliverySection';
import { FaqSection } from '../components/FaqSection';
import { InstallationTable } from '../components/InstallationTable';
import { InstallmentCalculator } from '../components/InstallmentCalculator';
import { ProductCard } from '../components/ProductCard';
import { SeoHead } from '../components/SeoHead';

interface CategorySeoFallback {
  seoTitle: string;
  seoDescription: string;
}

const SEO_FALLBACKS: Record<string, CategorySeoFallback> = {
  greenhouses: {
    seoTitle: 'Купить теплицу из поликарбоната в Беларуси от 600 руб. | Теплицы-маркет',
    seoDescription:
      'Арочные теплицы с двойной оцинковкой 20x20 и 40x20 мм, шагом дуг 1 м и 0,67 м. Рассрочка 0% на 3 месяца без банка и бесплатная доставка по Беларуси.',
  },
  frames: {
    seoTitle: 'Каркасы теплиц 20x20 и 40x20 мм, цельногнутые дуги | Теплицы-маркет',
    seoDescription:
      'Оцинкованные каркасы теплиц шириной 3 м, 3,5 м и 4 м без поликарбоната, цельногнутые дуги и перемычки с доставкой по Беларуси.',
  },
  polycarbonate: {
    seoTitle: 'Сотовый поликарбонат в Беларуси 4, 6, 8, 10 мм от 90 руб. | Теплицы-маркет',
    seoDescription:
      'Белорусский сотовый поликарбонат ЭкоСот, Парничок, Master, Скарб и Скарб-про ЛЮКС размером 2,10х6 м и 2,10х12 м в 12 цветах.',
  },
  monolit: {
    seoTitle: 'Профилированный монолитный поликарбонат Greca, Sinus, МП-20 | Теплицы-маркет',
    seoDescription:
      'Листы профилированного монолитного поликарбоната толщиной от 0,8 до 1,3 мм для навесов, террас и кровли. Бесплатная доставка по РБ от 5 листов.',
  },
  besedki: {
    seoTitle: 'Купить садовую беседку из поликарбоната от 570 руб. | Теплицы-маркет',
    seoDescription:
      '13 моделей беседок на оцинкованном каркасе 40x20x1,2 мм со столешницей и скамьями из шлифованной сухой обрезной доски. Доставка по Беларуси и рассрочка 0%.',
  },
};

export function CategoryPage({ category: propCategory }: { category?: CategoryId }) {
  const { slug } = useParams();
  const { catalog, loading } = useCatalog();
  const [search, setSearch] = useState('');
  const location = useLocation();

  const resolvedCatId = propCategory ?? slug ?? 'greenhouses';
  const categoriesList = (catalog?.categories ?? DEFAULT_CATEGORIES).filter(
    (c) => c.visible !== false
  );
  const catMeta =
    categoriesList.find((c) => c.id === resolvedCatId || c.path === location.pathname) ??
    DEFAULT_CATEGORIES.find((c) => c.id === resolvedCatId) ?? {
      id: resolvedCatId,
      path: location.pathname,
      navLabel: resolvedCatId,
      title: resolvedCatId,
      cardDesc: '',
      priceLabel: '',
      subtitle: '',
      image: '',
      visible: true,
    };

  const seoFallback = SEO_FALLBACKS[catMeta.id];
  const seoTitle = seoFallback?.seoTitle ?? `${catMeta.title} | Теплицы-маркет`;
  const seoDescription = seoFallback?.seoDescription ?? (catMeta.subtitle || catalog?.seo?.homeDescription || '');

  useEffect(() => {
    setSearch('');
  }, [catMeta.id]);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.hash]);

  const items =
    catalog?.products.filter((p) => {
      if (p.category !== catMeta.id || p.visible === false) return false;
      if (!search.trim()) return true;
      const q = search.trim().toLowerCase();
      return (
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.specs.some((s) => s.value.toLowerCase().includes(q))
      );
    }) ?? [];

  return (
    <>
      <SeoHead
        title={seoTitle}
        description={seoDescription}
        canonicalPath={catMeta.path}
      />

      {/* Architectural Dark Navy Header Banner */}
      <section className="border-b border-[#1E293B] bg-[#0F172A] py-5 text-white sm:py-9">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
            <Link to="/" className="hover:text-[#22D3EE]">Главная</Link>
            <span>/</span>
            <span className="font-semibold text-white">{catMeta.title}</span>
          </div>

          <div className="mt-2.5 flex flex-col justify-between gap-3.5 sm:mt-4 sm:gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                {catMeta.title}
              </h1>
              {catMeta.subtitle && (
                <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1] sm:mt-2.5 sm:text-base">
                  {catMeta.subtitle}
                </p>
              )}
            </div>

            <div className="relative w-full md:w-80">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Поиск по названию или размеру..."
                aria-label="Поиск в категории"
                className="w-full rounded-xl border border-[#334155] bg-[#1E293B] py-2.5 pl-10 pr-3.5 text-sm text-white placeholder:text-[#94A3B8] focus:border-[#22D3EE] focus:outline-none"
              />
            </div>
          </div>

          {/* Mobile & Tablet Horizontal Category Switcher (edge-to-edge scroll) */}
          <div className="-mx-4 mt-4 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:mt-5 lg:hidden">
            {categoriesList.map((c) => {
              const active = c.id === catMeta.id;
              return (
                <Link
                  key={c.id}
                  to={c.path}
                  className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                    active
                      ? 'bg-[#0E7490] text-white'
                      : 'border border-[#334155] bg-[#1E293B] text-[#CBD5E1] hover:text-white'
                  }`}
                >
                  {c.navLabel}
                </Link>
              );
            })}
            <Link
              to="/komplektuyushchie"
              className="shrink-0 rounded-xl border border-[#334155] bg-[#1E293B] px-3.5 py-2 text-xs font-bold text-[#CBD5E1] hover:text-white"
            >
              Комплектующие
            </Link>
          </div>
        </div>
      </section>

      {/* Main Workspace: Single unified Sticky Sidebar Left + 2-Col Products Right */}
      <section id="catalog-grid" data-surface="light" className="bg-[#F8FAFC] py-6 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <aside className="hidden lg:sticky lg:top-36 lg:col-span-3 lg:block">
              <div className="divide-y divide-[#E2E8F0] overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white shadow-2xs">
                <div className="p-4">
                  <h2 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#64748B]">
                    Разделы каталога
                  </h2>
                  <nav className="mt-3 flex flex-col gap-1" aria-label="Категории товаров">
                    {categoriesList.map((c) => {
                      const active = c.id === catMeta.id;
                      return (
                        <Link
                          key={c.id}
                          to={c.path}
                          className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                            active
                              ? 'bg-[#0E7490] text-white shadow-xs'
                              : 'text-[#334155] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
                          }`}
                        >
                          <span>{c.navLabel}</span>
                          <ArrowRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                        </Link>
                      );
                    })}
                    <Link
                      to="/komplektuyushchie"
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-[#334155] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                    >
                      <span>Комплектующие</span>
                      <ArrowRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                    </Link>
                  </nav>
                </div>

                {catMeta.id === 'greenhouses' && (
                  <div className="p-4">
                    <h2 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#64748B]">
                      На странице
                    </h2>
                    <div className="mt-2.5 flex flex-col gap-2 text-xs font-semibold">
                      <a href="#rassrochka" className="text-[#0E7490] hover:underline">Рассрочка 0% на 3 месяца</a>
                      <a href="#installation" className="text-[#0E7490] hover:underline">Таблица стоимости сборки</a>
                      <a href="#delivery" className="text-[#0E7490] hover:underline">Доставка по 4 областям</a>
                    </div>
                  </div>
                )}

                <div className="bg-[#F8FAFC] p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0E7490]">
                    <Truck className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Доставка по 4 областям</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                    Без предоплаты: оплата после доставки на адрес и осмотра комплектации.
                  </p>
                  <div className="mt-3 flex items-center gap-2 text-xs font-bold text-[#B45309]">
                    <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Рассрочка 50 / 25 / 25%</span>
                  </div>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-9">
              {loading ? (
                <div className="grid gap-5 md:grid-cols-2">
                  {[1, 2, 3, 4].map((n) => (
                    <div key={n} className="h-[440px] animate-pulse rounded-2xl bg-[#E2E8F0]" />
                  ))}
                </div>
              ) : items.length === 0 ? (
                <div className="rounded-2xl border border-[#CBD5E1] bg-white p-8 text-center sm:p-10">
                  <p className="text-base font-medium text-[#0F172A]">
                    {search.trim()
                      ? `По запросу «${search}» ничего не найдено.`
                      : 'В этом разделе пока нет доступных позиций.'}
                  </p>
                  {search.trim() && (
                    <button
                      type="button"
                      onClick={() => setSearch('')}
                      className="mt-3 cursor-pointer rounded-xl bg-[#0E7490] px-4 py-2 text-sm font-semibold text-white"
                    >
                      Показать все модели
                    </button>
                  )}
                </div>
              ) : (
                <>
                  <div className="mb-3 flex items-center justify-between text-xs font-semibold text-[#64748B]">
                    <span>Позиций в разделе: {items.length}</span>
                    {search.trim() && (
                      <button
                        type="button"
                        onClick={() => setSearch('')}
                        className="cursor-pointer text-[#0E7490] hover:underline"
                      >
                        Сбросить поиск
                      </button>
                    )}
                  </div>
                  <div className="grid gap-5 md:grid-cols-2">
                    {items.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {catMeta.showInstallment && <InstallmentCalculator />}
      {catMeta.showInstallation && <InstallationTable />}
      <CallbackInlineBanner />
      <DeliverySection />
      <FaqSection />
    </>
  );
}
