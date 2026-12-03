import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { SPRING_SNAPPY } from '../lib/motion';

const FAQ_ITEMS = [
  {
    q: 'Какой каркас выбрать под наши зимы — 20x20 или 40x20 мм?',
    a: 'Если теплица стоит в тихом дворе и зимой есть кому скинуть снег, достаточно трубы 20x20 мм. Для открытых участков на ветру и запаса прочности без постоянного присмотра лучше брать профиль 40x20 мм с частым шагом дуг 0,67 м.',
  },
  {
    q: 'Как оформить рассрочку 0% на 3 месяца без банка?',
    a: 'Никаких справок и визитов в банк: договор заполняется при передаче товара на участке. Половину цены отдаете после доставки на адрес, вторую часть делите на два равных платежа по 25% через 30 и 60 дней. Переплата ровно 0 рублей.',
  },
  {
    q: 'Какой поликарбонат идет в комплекте к теплицам?',
    a: 'В стандартный набор входит белорусский сотовый поликарбонат толщиной 4 мм с защитным УФ-слоем от выгорания. По запросу заменим лист на более плотный («Скарб» или «Скарб-про») или цветной поликарбонат.',
  },
  {
    q: 'Что уже включено в комплект при заказе теплицы?',
    a: 'Цельные оцинкованные дуги, продольные стяжки, два готовых торца с дверьми и двумя форточками, листы поликарбоната и весь болтовой/кровельный крепеж с инструкцией.',
  },
  {
    q: 'В какие области и как быстро вы привозите заказы?',
    a: 'Доставляем собственными машинами по Могилевской, Минской, Гомельской и Витебской областям. По Могилеву и району привозим за 1–2 дня, в остальные города выезжаем несколько раз в неделю по маршруту.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  return (
    <section id="faq" className="scroll-mt-24 py-8 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="font-display text-2xl font-extrabold text-[#0F172A] sm:text-4xl">
            Вопросы перед заказом
          </h2>
          <p className="mt-2 text-sm text-[#475569] sm:mt-2.5 sm:text-base">
            Основные нюансы по прочности дуг, рассрочке 0% и доставке в 4 области.
          </p>
        </div>

        <div className="mt-5 space-y-2.5 sm:mt-8 sm:space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
                  isOpen ? 'border-[#0D9488]' : 'border-[#CBD5E1]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-display text-sm font-bold text-[#0F172A] sm:text-base">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#64748B] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#0D9488]' : ''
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
                      <div className="border-t border-[#E2E8F0] px-5 py-3.5 text-sm leading-relaxed text-[#475569]">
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
    </section>
  );
}
