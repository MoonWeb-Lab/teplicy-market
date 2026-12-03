import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Phone } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { SPRING_SNAPPY } from '../lib/motion';

const FAQ_ITEMS = [
  {
    q: 'Какой каркас выбрать под наши зимы: 20x20 или 40x20 мм?',
    a: 'Если теплица стоит в закрытом от ветра дворе и зимой есть возможность счищать снег, достаточно трубы 20x20 мм. Для открытых участков и запаса прочности без постоянного присмотра лучше брать профиль 40x20 мм с частым шагом дуг 0,67 м.',
  },
  {
    q: 'Как оформить рассрочку 0% на 3 месяца без банка?',
    a: 'Справки о доходах и визит в банк не требуются: договор заполняется на месте. Половину цены оплачиваете после доставки на адрес, вторую часть делите на два равных платежа по 25% через 30 и 60 дней. Переплата ровно 0 рублей.',
  },
  {
    q: 'Какой поликарбонат идет в комплекте к теплицам?',
    a: 'В стандартный набор входит белорусский сотовый поликарбонат толщиной 4 мм с защитным УФ-слоем от выгорания. По запросу заменим лист на более плотный («Скарб» или «Скарб-про») или цветной поликарбонат.',
  },
  {
    q: 'Что уже включено в комплект при заказе теплицы?',
    a: 'Цельные оцинкованные дуги, продольные стяжки, два готовых торца с дверьми и двумя форточками, листы поликарбоната и весь болтовой и кровельный крепеж с инструкцией.',
  },
  {
    q: 'В какие области и как быстро вы привозите заказы?',
    a: 'Доставляем собственными машинами по Могилевской, Минской, Гомельской и Витебской областям. По Могилеву и району привозим за 1 или 2 дня, в остальные города выезжаем несколько раз в неделю по маршруту.',
  },
];

export function FaqSection() {
  const { catalog } = useCatalog();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  const phones = catalog?.company.phones ?? ['+375 (29) 160-68-46', '+375 (25) 905-72-18'];
  const phoneList = phones.slice(0, 2);

  return (
    <section id="faq" data-surface="light" className="scroll-mt-24 bg-[#F8FAFC] py-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left sticky intro & direct support card */}
          <div className="lg:sticky lg:top-36 lg:col-span-4">
            <span className="inline-block rounded-full border border-[#A5F3FC] bg-[#ECFEFF] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0E7490]">
              Частые вопросы
            </span>
            <h2 className="font-display mt-3 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
              Вопросы перед заказом
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Ответы по прочности дуг, условиям рассрочки 0% и доставке по 4 областям.
            </p>

            <div className="mt-5 rounded-2xl border border-[#CBD5E1] bg-white p-4 shadow-2xs">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0E7490]">
                Позвонить
              </p>
              <div className="mt-2.5 flex flex-col gap-2">
                {phoneList.map((phone, index) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                    className={
                      index === 0
                        ? 'font-display inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0E7490] px-3.5 py-2.5 text-sm font-bold text-white shadow-xs tabular-nums transition-colors hover:bg-[#155E75] active:scale-[0.99]'
                        : 'font-display inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-bold text-[#0F172A] tabular-nums transition-colors hover:border-[#0E7490] hover:bg-[#ECFEFF] hover:text-[#0E7490] active:scale-[0.99]'
                    }
                  >
                    <Phone
                      className={`h-4 w-4 shrink-0 ${index === 0 ? 'text-white' : 'text-[#0E7490]'}`}
                      aria-hidden="true"
                    />
                    <span>{phone}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right accordion list */}
          <div className="space-y-3 lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
                    isOpen ? 'border-[#0E7490] shadow-xs' : 'border-[#E2E8F0]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left sm:gap-4 sm:px-5 sm:py-4"
                  >
                    <span className="font-display text-sm font-bold text-[#0F172A] sm:text-base">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#64748B] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0E7490]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        animate={reduceMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                        exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={SPRING_SNAPPY}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#F1F5F9] px-4 py-3 text-xs leading-relaxed text-[#475569] sm:px-5 sm:py-3.5 sm:text-sm">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
