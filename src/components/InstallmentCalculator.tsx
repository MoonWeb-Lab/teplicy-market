import { useEffect, useState } from 'react';
import { Calculator, FileCheck2 } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { DEFAULT_INSTALLMENT } from '../data/defaultSiteConfig';

export function InstallmentCalculator() {
  const { catalog, selectedInstallment } = useCatalog();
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
    },
    {
      num: '02',
      title: instCfg.step2Title,
      amount: secondMonth,
      text: instCfg.step2Text,
    },
    {
      num: '03',
      title: instCfg.step3Title,
      amount: thirdMonth,
      text: instCfg.step3Text,
    },
  ];

  return (
    <section id="rassrochka" className="scroll-mt-24 py-8 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-[#1E3B30] bg-[#0F241D] p-5 text-white shadow-lg sm:p-8 lg:p-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#15803D] px-3 py-1 text-xs font-semibold text-white">
                <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                {instCfg.badgeText}
              </span>
              <h2 className="font-display mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                {instCfg.title}
              </h2>
              <p className="mt-2 text-sm text-[#B7CEC3] sm:mt-3 sm:text-base">
                {instCfg.subtitle}
              </p>
            </div>

            {activeProduct && (
              <div className="rounded-2xl border border-[#25473A] bg-[#163228] p-4 lg:col-span-6">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="installment-model"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#A5BDB3]"
                    >
                      <Calculator className="h-3.5 w-3.5 text-[#4ADE80]" aria-hidden="true" />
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
                      className="w-full rounded-xl border border-[#2C5446] bg-[#0F241D] px-3 py-2.5 text-sm font-medium text-white focus:border-[#4ADE80] focus:outline-none"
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
                      className="mb-1.5 block text-xs font-semibold text-[#A5BDB3]"
                    >
                      {activeProduct.optionLabel}
                    </label>
                    <select
                      id="installment-variant"
                      value={activeVariant?.id ?? ''}
                      onChange={(e) => setSelectedVarId(e.target.value)}
                      className="w-full rounded-xl border border-[#2C5446] bg-[#0F241D] px-3 py-2.5 text-sm font-medium text-white tabular-nums focus:border-[#4ADE80] focus:outline-none"
                    >
                      {activeProduct.variants.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.label} ({v.price} руб.)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-[#25473A] pt-3">
                  <span className="text-xs text-[#A5BDB3]">Итого к оплате (переплата 0 руб.):</span>
                  <span className="font-display text-xl font-extrabold text-[#4ADE80] tabular-nums">
                    {total} руб.
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 grid gap-3.5 sm:mt-8 sm:gap-5 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.num}
                className="relative overflow-hidden rounded-2xl bg-white p-4 text-[#0F241D] shadow-xs sm:p-6"
              >
                <span
                  aria-hidden="true"
                  className="font-display pointer-events-none absolute right-5 top-3 text-5xl font-extrabold text-[#15803D]/12 tabular-nums sm:text-6xl"
                >
                  {step.num}
                </span>
                <p className="text-xs font-bold uppercase tracking-wider text-[#15803D]">
                  {step.title}
                </p>
                <p className="font-display mt-1.5 text-2xl font-extrabold text-[#0F241D] tabular-nums sm:mt-2 sm:text-3xl">
                  {step.amount} руб.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#374A43] sm:mt-3">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
