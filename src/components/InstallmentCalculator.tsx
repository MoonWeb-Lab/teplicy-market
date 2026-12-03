import { useEffect, useState } from 'react';
import { Calculator, FileCheck2, Send } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { DEFAULT_INSTALLMENT } from '../data/defaultSiteConfig';

export function InstallmentCalculator() {
  const { catalog, selectedInstallment, openOrderModal } = useCatalog();
  const instCfg = catalog?.installment ?? DEFAULT_INSTALLMENT;

  const eligibleProducts =
    catalog?.products.filter(
      (p) => p.visible !== false && p.installmentAvailable && p.variants.length > 0
    ) ?? [];

  const [selectedProdId, setSelectedProdId] = useState<string>('');
  const [selectedVarId, setSelectedVarId] = useState<string>('');

  useEffect(() => {
    if (selectedInstallment) {
      const foundProd = eligibleProducts.find((p) => p.title === selectedInstallment.productTitle);
      if (foundProd) {
        setSelectedProdId(foundProd.id);
        const foundVar = foundProd.variants.find(
          (v) => v.label === selectedInstallment.variantLabel
        );
        if (foundVar) setSelectedVarId(foundVar.id);
        return;
      }
    }
    if (!selectedProdId && eligibleProducts[0]) {
      setSelectedProdId(eligibleProducts[0].id);
      setSelectedVarId(eligibleProducts[0].variants[0]?.id ?? '');
    }
  }, [selectedInstallment, eligibleProducts, selectedProdId]);

  const activeProduct =
    eligibleProducts.find((p) => p.id === selectedProdId) ?? eligibleProducts[0];
  const activeVariant =
    activeProduct?.variants.find((v) => v.id === selectedVarId) ?? activeProduct?.variants[0];

  const total = activeVariant?.price ?? 600;
  const firstMonth = Math.round(total * 0.5);
  const secondMonth = Math.round((total - firstMonth) / 2);
  const thirdMonth = total - firstMonth - secondMonth;

  const steps = [
    {
      num: '01',
      title: instCfg.step1Title,
      amount: firstMonth,
      text: instCfg.step1Text,
      dotBg: 'bg-[#0E7490] text-white',
    },
    {
      num: '02',
      title: instCfg.step2Title,
      amount: secondMonth,
      text: instCfg.step2Text,
      dotBg: 'bg-[#0F172A] text-white',
    },
    {
      num: '03',
      title: instCfg.step3Title,
      amount: thirdMonth,
      text: instCfg.step3Text,
      dotBg: 'bg-[#D97706] text-white',
    },
  ];

  return (
    <section id="rassrochka" className="scroll-mt-24 border-y border-[#E2E8F0] bg-[#F1F5F9] py-8 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left column */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A5F3FC] bg-[#ECFEFF] px-3 py-1 text-xs font-bold text-[#0E7490]">
              <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
              {instCfg.badgeText}
            </span>
            <h2 className="font-display mt-3 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
              {instCfg.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              {instCfg.subtitle}
            </p>

            {activeProduct && (
              <div className="mt-5 rounded-2xl border border-[#1E293B] bg-[#0F172A] p-4 text-white shadow-sm sm:mt-6 sm:p-5">
                <div className="space-y-3">
                  <div>
                    <label
                      htmlFor="installment-model"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#94A3B8]"
                    >
                      <Calculator className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                      Модель каталога
                    </label>
                    <select
                      id="installment-model"
                      value={activeProduct.id}
                      onChange={(e) => {
                        const next = eligibleProducts.find((p) => p.id === e.target.value);
                        setSelectedProdId(e.target.value);
                        setSelectedVarId(next?.variants[0]?.id ?? '');
                      }}
                      className="w-full rounded-xl border border-[#334155] bg-[#1E293B] px-3 py-2.5 text-sm font-medium text-white focus:border-[#22D3EE] focus:outline-none"
                    >
                      {eligibleProducts.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="installment-variant"
                      className="mb-1.5 block text-xs font-semibold text-[#94A3B8]"
                    >
                      {activeProduct.optionLabel}
                    </label>
                    <select
                      id="installment-variant"
                      value={activeVariant?.id ?? ''}
                      onChange={(e) => setSelectedVarId(e.target.value)}
                      className="w-full rounded-xl border border-[#334155] bg-[#1E293B] px-3 py-2.5 text-sm font-medium text-white tabular-nums focus:border-[#22D3EE] focus:outline-none"
                    >
                      {activeProduct.variants.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.label} ({v.price} руб.)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#1E293B] pt-3.5">
                  <span className="text-xs text-[#94A3B8]">Итого (переплата 0 руб.):</span>
                  <span className="font-display text-xl font-extrabold text-[#22D3EE] tabular-nums sm:text-2xl">
                    {total} руб.
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openOrderModal({
                      productTitle: activeProduct.title,
                      variantLabel: activeVariant?.label ?? '',
                      price: total,
                      isInstallment: true,
                    })
                  }
                  className="mt-3.5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#D97706] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B45309]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Оформить в рассрочку 0%</span>
                </button>
              </div>
            )}
          </div>

          {/* Right column: compact mobile header-aligned step cards */}
          <div className="space-y-3 sm:space-y-4 lg:col-span-7">
            {steps.map((step) => (
              <div
                key={step.num}
                className="flex flex-col gap-2 rounded-2xl border border-[#CBD5E1] bg-white p-4 shadow-2xs transition-colors hover:border-[#0E7490] sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-5"
              >
                <div className="flex items-start gap-3 sm:items-center sm:gap-4">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-display text-xs font-extrabold tabular-nums sm:h-10 sm:w-10 sm:text-sm ${step.dotBg}`}
                  >
                    {step.num}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#0E7490] sm:text-xs">
                        {step.title}
                      </p>
                      <span className="font-display shrink-0 text-lg font-extrabold text-[#0F172A] tabular-nums sm:hidden">
                        {step.amount} руб.
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569] sm:text-sm">{step.text}</p>
                  </div>
                </div>
                <div className="hidden shrink-0 pl-4 text-right sm:block">
                  <span className="font-display text-2xl font-extrabold text-[#0F172A] tabular-nums">
                    {step.amount} руб.
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
