import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Copy, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { DEFAULT_FOOTER, DEFAULT_HEADER } from '../data/defaultSiteConfig';
import { assetUrl } from '../utils/assetUrl';

export function Footer() {
  const { catalog, openOrderModal, openPrivacy } = useCatalog();
  const [viberCopied, setViberCopied] = useState(false);
  const company = catalog?.company;
  const footerCfg = catalog?.footer ?? DEFAULT_FOOTER;
  const headerCfg = catalog?.header ?? DEFAULT_HEADER;
  const hiddenCategoryPaths = new Set(
    (catalog?.categories ?? []).filter((c) => c.visible === false).map((c) => c.path)
  );
  const footerLinks = headerCfg.navLinks.filter(
    (item) => item.visible !== false && !hiddenCategoryPaths.has(item.to)
  );

  const phones = company?.phones ?? [
    '+375 (29) 160-68-46',
    '+375 (25) 905-72-18',
    '+375 (29) 846-65-65',
  ];
  const viberPhone = company?.viberPhone ?? '+375 (25) 905-72-18';
  const viberHref = company?.viberUrl ?? 'viber://chat?number=%2B375259057218';

  const handleViberClick = () => {
    try {
      navigator.clipboard?.writeText(viberPhone);
      setViberCopied(true);
      window.setTimeout(() => setViberCopied(false), 3500);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <footer id="contacts" className="scroll-mt-24 border-t border-[#1E293B] bg-[#0F172A] text-[#E2E8F0]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-14">
        {/* Flat upper showcase row without wrapper card */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#1E293B] pb-6 sm:gap-6 sm:pb-8 lg:flex-row lg:items-center">
          <div className="max-w-lg space-y-3">
            <Link to="/" className="inline-flex items-center gap-3 text-white">
              <img
                src={assetUrl('/images/brand-avatar.jpg')}
                alt="Логотип Теплицы-маркет"
                className="h-12 w-12 rounded-xl border border-[#334155] object-cover"
              />
              <div>
                <span className="font-display block text-xl font-extrabold tracking-tight">
                  {company?.brandName ?? 'Теплицы-маркет'}
                </span>
                <span className="text-xs text-[#94A3B8]">
                  Интернет-магазин · Могилев, Минск, Гомель, Витебск
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-[#CBD5E1]">
              {footerCfg.aboutText}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:shrink-0 lg:flex-nowrap lg:justify-end">
            <button
              type="button"
              onClick={() =>
                openOrderModal({
                  productTitle: 'Обратный звонок',
                  variantLabel: 'Консультация менеджера',
                  price: null,
                  isInstallment: false,
                })
              }
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#D97706] px-3.5 py-2.5 text-xs font-bold whitespace-nowrap text-white shadow-sm transition-colors hover:bg-[#B45309] sm:text-sm"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Заказать звонок</span>
            </button>
            <a
              href={viberHref}
              onClick={handleViberClick}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#7360F2] px-3.5 py-2.5 text-xs font-bold whitespace-nowrap text-white transition-colors hover:bg-[#5E4BD8] sm:text-sm"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Viber: {viberPhone}</span>
            </a>
            <a
              href={company?.instagramUrl ?? 'https://www.instagram.com/borikov.nikolay'}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-xl border border-[#334155] bg-[#1E293B] px-3 py-2.5 text-xs font-semibold whitespace-nowrap text-[#E2E8F0] transition-colors hover:border-[#22D3EE] hover:text-white"
            >
              <span>Instagram</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            </a>
            <a
              href={company?.tiktokUrl ?? 'https://www.tiktok.com/@tepliza123?_r=1'}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-xl border border-[#334155] bg-[#1E293B] px-3 py-2.5 text-xs font-semibold whitespace-nowrap text-[#E2E8F0] transition-colors hover:border-[#22D3EE] hover:text-white"
            >
              <span>TikTok</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Lower 3-column directory */}
        <div className="mt-6 grid gap-6 sm:mt-8 sm:gap-8 md:grid-cols-3 lg:gap-12">
          <div className="space-y-3">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#22D3EE]">
              Каталог и условия
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#CBD5E1]">
              {footerLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="transition-colors hover:text-[#22D3EE]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#22D3EE]">
              Телефоны и адрес
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              {phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                    className="inline-flex items-center gap-2 font-bold text-white tabular-nums transition-colors hover:text-[#22D3EE]"
                  >
                    <Phone className="h-4 w-4 text-[#0E7490]" aria-hidden="true" />
                    {phone}
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-2 pt-1 text-xs text-[#94A3B8]">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                <span>{company?.workingHours ?? 'с 9:00 до 21:00 ежедневно'}</span>
              </li>
              <li className="flex items-start gap-2 text-xs text-[#94A3B8]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                <span>{company?.address ?? 'г. Могилев, ул. Островского, 64'}</span>
              </li>
            </ul>
            {viberCopied && (
              <p className="inline-flex items-center gap-1 text-[11px] text-[#22D3EE]">
                <Copy className="h-3 w-3" aria-hidden="true" />
                Номер {viberPhone} скопирован в буфер обмена
              </p>
            )}
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#22D3EE]">
              Реквизиты и документы
            </h3>
            <div className="space-y-1.5 border-l-2 border-[#1E293B] pl-4 text-xs leading-relaxed text-[#CBD5E1]">
              <p>УНП: {company?.unp ?? '791383026'}</p>
              <p className="break-all">р/с: {company?.iban ?? 'BY77ALFA30132G51780010270000'}</p>
              <p>{company?.bankName ?? 'ЗАО «Альфа-Банк»'}, BIC {company?.bic ?? 'ALFABY2X'}</p>
              <p className="pt-1 text-[#94A3B8]">Самовывоз: {company?.address ?? 'г. Могилев, ул. Островского, 64'}</p>
            </div>
            <button
              type="button"
              onClick={openPrivacy}
              className="cursor-pointer text-xs text-[#22D3EE] underline decoration-[#1E293B] underline-offset-4 hover:text-white"
            >
              Политика конфиденциальности и cookie
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#1E293B] pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {footerCfg.copyrightText}</p>
          <p>{footerCfg.deliveryNote}</p>
        </div>
      </div>
    </footer>
  );
}
