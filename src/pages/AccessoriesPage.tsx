import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquareQuote, Plus, ShoppingCart } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { CallbackInlineBanner } from '../components/CallbackInlineBanner';
import { DeliverySection } from '../components/DeliverySection';
import { SeoHead } from '../components/SeoHead';
import { assetUrl } from '../utils/assetUrl';

export function AccessoriesPage() {
  const { catalog, openOrderModal, addToCart, cart, openCartDrawer } = useCatalog();
  const accessories = (catalog?.accessories ?? []).filter((a) => a.visible !== false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <>
      <SeoHead
        title="Комплектующие для поликарбоната и теплиц | Теплицы-маркет"
        description="Алюминиевые и пластиковые профили, герметизирующая и перфорированная ленты, термошайбы, стяжная лента, саморезы и уплотнители с доставкой по Беларуси."
        canonicalPath="/komplektuyushchie"
      />

      <section className="border-b border-[#1E293B] bg-[#0F172A] py-5 text-white sm:py-9">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
            <Link to="/" className="hover:text-[#22D3EE]">Главная</Link>
            <span>/</span>
            <span className="font-semibold text-white">Комплектующие</span>
          </div>

          <h1 className="font-display mt-3 text-2xl font-extrabold text-white sm:mt-4 sm:text-4xl">
            Комплектующие для монтажа поликарбоната
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#CBD5E1] sm:mt-2.5 sm:text-base">
            Профили, защитные ленты, термошайбы и стяжки для правильной установки листов толщиной 4, 6, 8 и 10 мм. Добавляйте нужные детали прямо в общий заказ.
          </p>
        </div>
      </section>

      <section data-surface="light" className="bg-[#F8FAFC] py-6 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {accessories.map((item) => {
              const key = `${item.id}::Комплектующие::`;
              const inCartCount = cart.find((c) => c.key === key)?.quantity ?? 0;

              return (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white shadow-2xs transition-[border-color,box-shadow] duration-200 hover:border-[#0E7490] hover:shadow-md"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#F1F5F9]">
                    <img
                      src={assetUrl(item.image)}
                      alt={item.title}
                      width={480}
                      height={300}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <h2 className="font-display text-base font-extrabold text-[#0F172A]">{item.title}</h2>
                    <p className="mt-1.5 text-sm text-[#475569]">{item.note}</p>

                    <div className="mt-auto border-t border-[#F1F5F9] pt-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-display text-lg font-extrabold text-[#0E7490] tabular-nums">
                          {item.price ? `${item.price} руб.` : 'Цена по запросу'}
                        </span>
                      </div>

                      <div className="mt-3 grid grid-cols-2 gap-2">
                        {inCartCount > 0 ? (
                          <button
                            type="button"
                            onClick={openCartDrawer}
                            className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#0E7490] bg-[#ECFEFF] px-3 py-2 text-xs font-bold text-[#0E7490]"
                          >
                            <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>В заказе ({inCartCount})</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              addToCart({
                                productId: item.id,
                                productTitle: item.title,
                                variantLabel: 'Комплектующие',
                                price: item.price,
                                image: item.image,
                              })
                            }
                            className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#0E7490] px-3 py-2 text-xs font-bold text-white hover:bg-[#155E75]"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>В заявку</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() =>
                            openOrderModal({
                              productTitle: item.title,
                              variantLabel: 'Комплектующие',
                              price: item.price,
                              isInstallment: false,
                            })
                          }
                          className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#D97706] px-3 py-2 text-xs font-bold text-white hover:bg-[#B45309]"
                        >
                          <MessageSquareQuote className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Уточнить</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CallbackInlineBanner />
      <DeliverySection />
    </>
  );
}
