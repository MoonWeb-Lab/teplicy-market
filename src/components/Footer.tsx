import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Copy, MapPin, MessageCircle, Phone } from 'lucide-react';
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
    <footer id="contacts" className="scroll-mt-24 border-t border-[#1C3B30] bg-[#090D16] text-[#DFECE6]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="grid gap-7 sm:gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 text-white">
              <img
                src={assetUrl('/images/brand-avatar.jpg')}
                alt="Логотип Теплицы-маркет"
                className="h-11 w-11 rounded-full border border-[#2C5647] object-cover"
              />
              <span className="font-display text-xl font-extrabold tracking-tight">
                {company?.brandName ?? 'Теплицы-маркет'}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#A3BCAE]">
              {footerCfg.aboutText}
            </p>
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
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#D97706] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B45309]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Заказать звонок
            </button>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Разделы каталога
            </h3>
            <ul className="space-y-2 text-sm text-[#B7CEC3]">
              {footerLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="transition-colors hover:text-[#86EFAC]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Контакты и связь
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B7CEC3]">
              {phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                    className="inline-flex items-center gap-2 font-semibold text-white tabular-nums transition-colors hover:text-[#86EFAC]"
                  >
                    <Phone className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                    {phone}
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-2 pt-1">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" aria-hidden="true" />
                <span>{company?.workingHours ?? 'с 9:00 до 21:00 ежедневно'}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" aria-hidden="true" />
                <span>{company?.address ?? 'г. Могилев, ул. Островского, 64'}</span>
              </li>
            </ul>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={viberHref}
                onClick={handleViberClick}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#7360F2]/60 bg-[#7360F2]/25 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#7360F2]/40"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Viber: {viberPhone}</span>
              </a>
              <a
                href={company?.instagramUrl ?? 'https://www.instagram.com/borikov.nikolay'}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-[#244337] px-3 py-1.5 text-xs font-medium text-[#CFE0D8] transition-colors hover:border-[#22C55E] hover:text-white"
              >
                Instagram
              </a>
              <a
                href={company?.tiktokUrl ?? 'https://www.tiktok.com/@tepliza123?_r=1'}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-[#244337] px-3 py-1.5 text-xs font-medium text-[#CFE0D8] transition-colors hover:border-[#22C55E] hover:text-white"
              >
                TikTok
              </a>
            </div>
            {viberCopied && (
              <p className="inline-flex items-center gap-1 text-[11px] text-[#86EFAC]">
                <Copy className="h-3 w-3" aria-hidden="true" />
                Номер {viberPhone} скопирован (если на компьютере не установлен Viber)
              </p>
            )}
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Реквизиты и документы
            </h3>
            <div className="space-y-1.5 rounded-2xl border border-[#1E3A2F] bg-[#10261E] p-4 text-xs leading-relaxed text-[#B7CEC3]">
              <p>УНП: {company?.unp ?? '791383026'}</p>
              <p className="break-all">р/с: {company?.iban ?? 'BY77ALFA30132G51780010270000'}</p>
              <p>{company?.bankName ?? 'ЗАО «Альфа-Банк»'}, BIC {company?.bic ?? 'ALFABY2X'}</p>
              <p className="pt-1 text-[#89A598]">Самовывоз: {company?.address ?? 'г. Могилев, ул. Островского, 64'}</p>
            </div>
            <button
              type="button"
              onClick={openPrivacy}
              className="cursor-pointer text-xs text-[#86EFAC] underline decoration-[#2A5344] underline-offset-4 hover:text-white"
            >
              Политика конфиденциальности и cookie
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#1C3B30] pt-6 text-xs text-[#89A598] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {footerCfg.copyrightText}</p>
          <p>{footerCfg.deliveryNote}</p>
        </div>
      </div>
    </footer>
  );
}
