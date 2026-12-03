import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { LayoutGrid, Menu, MessageCircle, Phone, ShieldCheck, ShoppingCart, X } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { DEFAULT_HEADER } from '../data/defaultSiteConfig';
import { SPRING_SNAPPY } from '../lib/motion';
import { assetUrl } from '../utils/assetUrl';

export function Header() {
  const { catalog, openOrderModal, cartCount, openCartDrawer } = useCatalog();
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const location = useLocation();
  const navigate = useNavigate();

  const headerCfg = catalog?.header ?? DEFAULT_HEADER;
  const hiddenCategoryPaths = new Set(
    (catalog?.categories ?? []).filter((c) => c.visible === false).map((c) => c.path)
  );
  const navLinks = headerCfg.navLinks.filter(
    (item) => item.visible !== false && !hiddenCategoryPaths.has(item.to)
  );

  const phones = catalog?.company.phones ?? [
    '+375 (29) 160-68-46',
    '+375 (25) 905-72-18',
    '+375 (29) 846-65-65',
  ];
  const topPhone1 = phones[0] ?? '+375 (29) 160-68-46';
  const topPhone2 = phones[1] ?? '+375 (25) 905-72-18';
  const viberHref = catalog?.company.viberUrl ?? 'viber://chat?number=%2B375259057218';

  const handleOpenCall = () => {
    setMobileOpen(false);
    openOrderModal({
      productTitle: 'Консультация и подбор',
      variantLabel: 'Обратный звонок',
      price: null,
      isInstallment: false,
    });
  };

  const scrollToSection = (sectionId: 'catalog' | 'contacts') => {
    setMobileOpen(false);
    const el = document.getElementById(sectionId);
    if (el && (sectionId === 'contacts' || location.pathname === '/')) {
      el.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    navigate(`/#${sectionId}`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E0D6] bg-white">
      <div className="bg-[#0F241D] text-[11px] text-[#DCE8E2] sm:text-xs">
        <div className="mx-auto flex max-w-7xl flex-col gap-1.5 px-3 py-1.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="hidden items-center gap-4 sm:flex">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#86EFAC]">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{headerCfg.topBadgeText}</span>
            </span>
            <span className="hidden text-[#A5BDB3] lg:inline">
              {headerCfg.topScheduleText}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 sm:justify-end">
            <a
              href={`tel:${topPhone1.replace(/[^+\d]/g, '')}`}
              className="font-bold text-white tabular-nums transition-colors hover:text-[#86EFAC]"
            >
              {topPhone1}
            </a>
            <span className="hidden text-[#466358] sm:inline">·</span>
            <div className="flex items-center gap-1.5">
              <a
                href={`tel:${topPhone2.replace(/[^+\d]/g, '')}`}
                className="font-bold text-white tabular-nums transition-colors hover:text-[#86EFAC]"
              >
                {topPhone2}
              </a>
              <a
                href={viberHref}
                aria-label="Написать в Viber"
                className="inline-flex items-center gap-1 rounded-md bg-[#7360F2] px-1.5 py-0.5 text-[10px] font-bold text-white transition-colors hover:bg-[#5E4BD8]"
              >
                <MessageCircle className="h-3 w-3" aria-hidden="true" />
                <span>Viber</span>
              </a>
            </div>
          </div>

          <div className="grid w-full grid-cols-2 gap-2 pt-0.5 sm:hidden">
            <button
              type="button"
              onClick={() => scrollToSection('catalog')}
              className="inline-flex min-h-9 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#15803D] px-3 py-1.5 text-[13px] font-bold text-white shadow-2xs transition-colors active:scale-[0.98]"
            >
              <LayoutGrid className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Каталог</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contacts')}
              className="inline-flex min-h-9 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#2C4B40] bg-[#163128] px-3 py-1.5 text-[13px] font-bold text-white shadow-2xs transition-colors active:scale-[0.98]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#86EFAC]" aria-hidden="true" />
              <span>Контакты</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3 sm:h-16 sm:px-6">
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2 text-[#0F241D] transition-opacity hover:opacity-85 sm:gap-2.5"
            aria-label="На главную Теплицы-маркет"
          >
            <img
              src={assetUrl('/images/brand-avatar.jpg')}
              alt="Логотип Теплицы-маркет"
              className="h-9 w-9 shrink-0 rounded-full border border-[#D4DDD0] object-cover shadow-2xs sm:h-11 sm:w-11"
            />
            <span className="font-display whitespace-nowrap text-[18px] font-extrabold tracking-tight sm:text-[22px] lg:text-[23px]">
              Теплицы<span className="text-[#15803D]">-маркет</span>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => scrollToSection('catalog')}
            className="hidden cursor-pointer items-center gap-1.5 rounded-xl bg-[#DCFCE7] px-3 py-1.5 text-xs font-bold text-[#15803D] transition-colors hover:bg-[#15803D] hover:text-white sm:inline-flex"
          >
            <LayoutGrid className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Каталог</span>
          </button>
        </div>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Основная навигация">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-lg px-2 py-1.5 text-[12.5px] font-medium whitespace-nowrap transition-colors 2xl:px-2.5 2xl:text-[13px] ${
                  isActive
                    ? 'bg-[#DCFCE7] font-semibold text-[#15803D]'
                    : 'text-[#374A43] hover:bg-[#ECEEE7] hover:text-[#0F241D]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={() => scrollToSection('contacts')}
            className="cursor-pointer rounded-lg px-2 py-1.5 text-[12.5px] font-medium whitespace-nowrap text-[#374A43] transition-colors hover:bg-[#ECEEE7] hover:text-[#0F241D] 2xl:px-2.5 2xl:text-[13px]"
          >
            Контакты
          </button>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={openCartDrawer}
            aria-label={`Открыть список заказа (${cartCount})`}
            className="relative inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#D4DDD0] bg-[#FAF9F5] px-2 py-1.5 text-xs font-semibold text-[#0F241D] transition-colors hover:border-[#15803D] hover:text-[#15803D] sm:gap-1.5 sm:px-3 sm:py-2 sm:text-sm"
          >
            <ShoppingCart className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
            <span className="hidden sm:inline">Заказ</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#15803D] px-1.5 text-[11px] font-bold text-white tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={handleOpenCall}
            aria-label="Заказать звонок"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#C2410C] text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#9A3412] active:scale-[0.98] sm:h-auto sm:w-auto sm:px-3.5 sm:py-2 sm:text-sm"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Заказать звонок</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-[#D4DDD0] bg-white text-[#0F241D] transition-colors hover:bg-[#ECEEE7] sm:h-10 sm:w-10 xl:hidden"
            aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4 sm:h-5 sm:w-5" /> : <Menu className="h-4 w-4 sm:h-5 sm:w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={SPRING_SNAPPY}
            className="border-t border-[#E2E0D6] bg-white xl:hidden"
          >
            <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3 sm:px-6" aria-label="Мобильное меню">
              <button
                type="button"
                onClick={() => scrollToSection('catalog')}
                className="flex cursor-pointer items-center gap-2 rounded-xl bg-[#DCFCE7] px-4 py-3 text-left text-[15px] font-bold text-[#15803D]"
              >
                <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                <span>Каталог</span>
              </button>
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#DCFCE7] font-semibold text-[#15803D]'
                        : 'text-[#0F241D] hover:bg-[#ECEEE7]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={() => scrollToSection('contacts')}
                className="flex cursor-pointer items-center gap-2 rounded-xl border border-[#D4DDD0] bg-[#FAF9F5] px-4 py-3 text-left text-[15px] font-bold text-[#0F241D] hover:bg-[#ECEEE7]"
              >
                <Phone className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                <span>Контакты</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
