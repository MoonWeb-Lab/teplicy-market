import { useState } from 'react';
import { CalendarClock, ChevronDown, MapPin, ShieldCheck, Truck } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { DEFAULT_DELIVERY } from '../data/defaultSiteConfig';

const REGIONS = [
  {
    name: 'Могилевская область',
    main: 'Могилев, Бобруйск, Осиповичи, Горки, Кричев, Быхов, Шклов',
    extra: 'Костюковичи, Климовичи, Чаусы, Славгород, Кличев, Мстиславль, Белыничи, Чериков, Круглое, Кировск, Глуск, Хотимск',
  },
  {
    name: 'Минская область',
    main: 'Минск, Борисов, Солигорск, Молодечно, Жодино, Слуцк, Дзержинск',
    extra: 'Вилейка, Марьина Горка, Столбцы, Смолевичи, Несвиж, Заславль, Фаниполь, Березино, Любань, Старые Дороги, Логойск, Клецк',
  },
  {
    name: 'Гомельская область',
    main: 'Гомель, Мозырь, Жлобин, Светлогорск, Речица, Калинковичи, Рогачев',
    extra: 'Добруш, Житковичи, Хойники, Петриков, Ельск, Буда-Кошелево, Ветка, Чечерск, Наровля, Корма, Лельчицы',
  },
  {
    name: 'Витебская область',
    main: 'Витебск, Орша, Новополоцк, Полоцк, Поставы, Глубокое, Лепель',
    extra: 'Новолукомль, Городок, Барань, Толочин, Браслав, Чашники, Миоры, Сенно, Верхнедвинск, Докшицы, Дубровно',
  },
];

export function DeliverySection() {
  const { catalog } = useCatalog();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const deliveryCfg = catalog?.delivery ?? DEFAULT_DELIVERY;

  return (
    <section id="delivery" className="scroll-mt-24 border-y border-[#1E293B] bg-[#0F172A] py-8 text-white sm:py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left column */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#22D3EE]">
              <Truck className="h-4 w-4" aria-hidden="true" />
              {deliveryCfg.badgeText}
            </span>
            <h2 className="font-display mt-2 text-2xl font-extrabold text-white sm:text-4xl">
              {deliveryCfg.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1] sm:mt-3 sm:text-base">
              {deliveryCfg.subtitle}
            </p>

            <div className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-3.5">
              <div className="rounded-2xl border border-[#334155] bg-[#1E293B] p-4">
                <ShieldCheck className="h-5 w-5 text-[#22D3EE] sm:h-6 sm:w-6" aria-hidden="true" />
                <h3 className="font-display mt-2 text-sm font-bold text-white sm:mt-2.5">
                  {deliveryCfg.card1Title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1] sm:mt-1.5">
                  {deliveryCfg.card1Text}
                </p>
              </div>

              <div className="rounded-2xl border border-[#334155] bg-[#1E293B] p-4">
                <CalendarClock className="h-5 w-5 text-[#F59E0B] sm:h-6 sm:w-6" aria-hidden="true" />
                <h3 className="font-display mt-2 text-sm font-bold text-white sm:mt-2.5">
                  {deliveryCfg.card2Title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1] sm:mt-1.5">
                  {deliveryCfg.card2Text}
                </p>
              </div>
            </div>
          </div>

          {/* Right column: crisp edge-to-edge text on mobile, indented under icon on sm+ */}
          <div className="divide-y divide-[#1E293B] overflow-hidden rounded-2xl border border-[#334155] bg-[#1E293B]/65 sm:rounded-3xl lg:col-span-6">
            {REGIONS.map((region) => {
              const isOpen = Boolean(expanded[region.name]);
              return (
                <div key={region.name} className="p-4 transition-colors hover:bg-[#1E293B] sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0E7490]/30 text-[#22D3EE] sm:h-8 sm:w-8 sm:rounded-xl">
                        <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-sm font-bold text-white sm:text-base">{region.name}</h3>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setExpanded((prev) => ({ ...prev, [region.name]: !prev[region.name] }))
                      }
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 text-xs font-semibold text-[#22D3EE] hover:underline"
                    >
                      <span>{isOpen ? 'Скрыть' : 'Все города'}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1] sm:pl-10 sm:text-sm">
                    {region.main}
                    {isOpen ? `, ${region.extra}` : ''}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
