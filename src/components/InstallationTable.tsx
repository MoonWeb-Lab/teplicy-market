import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Wrench } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { SPRING_SNAPPY } from '../lib/motion';

const INSTALL_TABS = [
  {
    id: 'arch-3m',
    label: 'Теплицы ширина 3 м',
    rows: [
      { size: 'Длина 4 метра', price: 'от 140 руб.' },
      { size: 'Длина 6 метров', price: 'от 160 руб.' },
      { size: 'Длина 8 метров', price: 'от 180 руб.' },
      { size: 'Длина 10 метров', price: 'от 200 руб.' },
    ],
  },
  {
    id: 'wide',
    label: 'Широкие 3,5 и 4 м',
    rows: [
      { size: 'Длина 4 метра', price: 'от 160 руб.' },
      { size: 'Длина 6 метров', price: 'от 180 руб.' },
      { size: 'Длина 8 метров', price: 'от 200 руб.' },
      { size: 'Длина 10 метров', price: 'от 220 руб.' },
    ],
  },
  {
    id: 'besedki',
    label: 'Сборка беседок',
    rows: [
      { size: 'Длина 1,9 м (до 8 чел.)', price: 'от 120 руб.' },
      { size: 'Длина 3 м (до 10 чел.)', price: 'от 140 руб.' },
      { size: 'Длина 4 м (до 12 чел.)', price: 'от 160 руб.' },
    ],
  },
];

const INSTALL_PERKS = [
  'Монтаж выполняем в день доставки или в удобную вам дату',
  'Выравниваем основание и герметизируем торцы поликарбоната',
  'Подсказываем оптимальную схему установки под грунт или брус',
];

export function InstallationTable() {
  const [activeTabId, setActiveTabId] = useState(INSTALL_TABS[0].id);
  const { openOrderModal } = useCatalog();
  const activeTab = INSTALL_TABS.find((t) => t.id === activeTabId) ?? INSTALL_TABS[0];

  return (
    <section id="installation" className="scroll-mt-24 bg-[#F8FAFC] py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left column: service overview & CTA */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A5F3FC] bg-[#ECFEFF] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0E7490]">
              <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
              Монтаж под ключ
            </span>
            <h2 className="font-display mt-3 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
              Стоимость сборки на вашем участке
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
              Точную сумму монтажа рассчитаем при оформлении заказа с учетом типа грунта и длины конструкции.
            </p>

            <ul className="mt-5 space-y-2.5">
              {INSTALL_PERKS.map((perk) => (
                <li key={perk} className="flex items-start gap-2.5 text-sm text-[#334155]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ECFEFF] text-[#0E7490]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{perk}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() =>
                openOrderModal({
                  productTitle: `Заказ с установкой (${activeTab.label})`,
                  variantLabel: 'Консультация по монтажу',
                  price: null,
                  isInstallment: false,
                })
              }
              className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-xl bg-[#0E7490] px-6 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#155E75]"
            >
              Заказать с установкой
            </button>
          </div>

          {/* Right column: Interactive tabbed price matrix */}
          <div className="rounded-3xl border border-[#CBD5E1] bg-white p-4 shadow-xs sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap gap-1.5 rounded-xl bg-[#F1F5F9] p-1">
              {INSTALL_TABS.map((tab) => {
                const active = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTabId(tab.id)}
                    className={`relative flex-1 cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                      active ? 'text-white' : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="installTabIndicator"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-lg bg-[#0E7490]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-[#E2E8F0]">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#0F172A] text-xs uppercase text-[#CBD5E1]">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Размер конструкции</th>
                    <th className="px-5 py-3 text-right font-semibold">Стоимость сборки</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {activeTab.rows.map((row) => (
                    <tr key={row.size} className="bg-white transition-colors hover:bg-[#F8FAFC]">
                      <td className="px-5 py-3.5 font-medium text-[#0F172A]">{row.size}</td>
                      <td className="px-5 py-3.5 text-right font-display font-extrabold text-[#0E7490] tabular-nums">
                        {row.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
