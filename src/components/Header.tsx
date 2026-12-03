import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Clock,
  LayoutGrid,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  ShoppingCart,
  X,
} from 'lucide-react';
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
    <header className="sticky top-0 z-40 border-b border-[#CBD5E1] bg-white/95 backdrop-blur-md">
      {/* Top utility ribbon: compact schedule on desktop, phones + quick buttons on mobile */}
      <div className="bg-[#0F172A] text-[11px] text-[#CBD5E1] sm:text-xs">
        <div className="mx-auto flex max-w-7xl flex-col gap-1.5 px-3.5 py-2 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-1.5">
          <div className="hidden items-center gap-4 sm:flex">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#22D3EE]">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{headerCfg.topBadgeText}</span>
            </span>
            <span className="hidden items-center gap-1.5 text-[#94A3B8] md:inline-flex">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#22D3EE]" aria-hidden="true" />
              <span>{catalog?.company.address ?? 'г. Могилев, ул. Островского, 64'}</span>
            </span>
            <span className="hidden items-center gap-1.5 text-[#94A3B8] lg:inline-flex">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#22D3EE]" aria-hidden="true" />
              <span>{catalog?.company.workingHours ?? 'с 9:00 до 21:00 ежедневно'}</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 sm:hidden">
            <a
              href={`tel:${topPhone1.replace(/[^+\d]/g, '')}`}
              className="text-[13px] font-bold leading-tight text-white tabular-nums transition-colors hover:text-[#22D3EE]"
            >
              {topPhone1}
            </a>
            <div className="flex items-center gap-1.5">
              <a
                href={`tel:${topPhone2.replace(/[^+\d]/g, '')}`}
                className="text-[13px] font-bold leading-tight text-white tabular-nums transition-colors hover:text-[#22D3EE]"
              >
                {topPhone2}
              </a>
              <a
                href={viberHref}
                aria-label="Написать в Viber"
                className="inline-flex items-center gap-1 rounded-md bg-[#7360F2] px-1.5 py-0.5 text-[10px] font-bold text-white"
              >
                <MessageCircle className="h-3 w-3" aria-hidden="true" />
                <span>Viber</span>
              </a>
            </div>
          </div>

          <div className="hidden items-center gap-4 sm:flex">
            <span className="text-[#94A3B8]">Оплата после доставки на адрес или рассрочка 0%</span>
            <a
              href={viberHref}
              className="inline-flex items-center gap-1 rounded-md bg-[#7360F2] px-2 py-0.5 text-[11px] font-bold text-white transition-colors hover:bg-[#5E4BD8]"
            >
              <MessageCircle className="h-3 w-3" aria-hidden="true" />
              <span>Чат в Viber</span>
            </a>
          </div>

          <div className="grid w-full grid-cols-2 gap-2 pt-0.5 sm:hidden">
            <button
              type="button"
              onClick={() => scrollToSection('catalog')}
              className="inline-flex min-h-8 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#0E7490] px-2.5 py-1 text-xs font-bold text-white transition-transform active:scale-[0.98]"
            >
              <LayoutGrid className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Каталог</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contacts')}
              className="inline-flex min-h-8 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#334155] bg-[#1E293B] px-2.5 py-1 text-xs font-bold text-white transition-transform active:scale-[0.98]"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#22D3EE]" aria-hidden="true" />
              <span>Контакты</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main showroom row: brand lockup left, phone block + cart + CTA right */}
      <div className="mx-auto flex h-[52px] max-w-7xl items-center justify-between gap-2 px-3.5 sm:h-[60px] sm:gap-3 sm:px-6">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5 text-[#0F172A] transition-opacity hover:opacity-85"
          aria-label="На главную Теплицы-маркет"
        >
          <img
            src={assetUrl('/images/brand-avatar.jpg')}
            alt="Логотип Теплицы-маркет"
            className="h-9 w-9 shrink-0 rounded-xl border border-[#CBD5E1] object-cover shadow-2xs sm:h-11 sm:w-11"
          />
          <div className="flex flex-col">
            <span className="font-display whitespace-nowrap text-[18px] font-extrabold leading-none tracking-tight sm:text-[22px]">
              Теплицы<span className="text-[#0E7490]">-маркет</span>
            </span>
            <span className="mt-0.5 text-[11px] font-medium leading-tight text-[#64748B]">
              Интернет-магазин
              <span className="hidden sm:inline"> · Доставка по 4 областям РБ</span>
            </span>
          </div>
        </Link>

        {/* Desktop primary phone switcher card */}
        <div className="hidden items-center gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-1.5 lg:flex">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#ECFEFF] text-[#0E7490]">
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <a
              href={`tel:${topPhone1.replace(/[^+\d]/g, '')}`}
              className="font-display text-sm font-extrabold text-[#0F172A] tabular-nums transition-colors hover:text-[#0E7490]"
            >
              {topPhone1}
            </a>
          </div>
          <span className="h-4 w-px bg-[#CBD5E1]" aria-hidden="true" />
          <div className="flex items-center gap-2">
            <a
              href={`tel:${topPhone2.replace(/[^+\d]/g, '')}`}
              className="font-display text-sm font-extrabold text-[#0F172A] tabular-nums transition-colors hover:text-[#0E7490]"
            >
              {topPhone2}
            </a>
            <a
              href={viberHref}
              aria-label="Написать в Viber"
              className="inline-flex items-center gap-1 rounded-lg bg-[#7360F2] px-2 py-0.5 text-[11px] font-bold text-white transition-colors hover:bg-[#5E4BD8]"
            >
              <MessageCircle className="h-3 w-3" aria-hidden="true" />
              <span>Viber</span>
            </a>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Tablet phones shortcut */}
          <div className="hidden items-center gap-2 pr-1 sm:flex lg:hidden">
            <a
              href={`tel:${topPhone1.replace(/[^+\d]/g, '')}`}
              className="text-xs font-bold text-[#0F172A] tabular-nums"
            >
              {topPhone1}
            </a>
          </div>

          <button
            type="button"
            onClick={openCartDrawer}
            aria-label={`Открыть список заказа (${cartCount})`}
            className="relative inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0E7490] hover:text-[#0E7490] sm:px-3.5 sm:py-2 sm:text-sm"
          >
            <ShoppingCart className="h-4 w-4 text-[#0E7490]" aria-hidden="true" />
            <span className="hidden sm:inline">Заказ</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0E7490] px-1.5 text-[11px] font-bold text-white tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={handleOpenCall}
            aria-label="Заказать звонок"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#D97706] text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#B45309] active:scale-[0.98] sm:h-auto sm:w-auto sm:px-4 sm:py-2 sm:text-sm"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Заказать звонок</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-[#CBD5E1] bg-white text-[#0F172A] transition-colors hover:bg-[#F1F5F9] sm:h-10 sm:w-10 xl:hidden"
            aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4 sm:h-5 sm:w-5" /> : <Menu className="h-4 w-4 sm:h-5 sm:w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop architectural underline navigation bar */}
      <div className="hidden border-t border-[#E2E8F0] bg-[#F8FAFC] xl:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => scrollToSection('catalog')}
              className="mr-3 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0E7490] px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#155E75]"
            >
              <LayoutGrid className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Каталог</span>
            </button>

            <nav className="flex items-center gap-1" aria-label="Основная навигация">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `border-b-2 px-3 py-2.5 text-[13px] whitespace-nowrap transition-colors ${
                      isActive
                        ? 'border-[#0E7490] font-bold text-[#0E7490]'
                        : 'border-transparent font-medium text-[#475569] hover:border-[#CBD5E1] hover:text-[#0F172A]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection('contacts')}
            className="inline-flex cursor-pointer items-center gap-1.5 border-b-2 border-transparent px-3 py-2.5 text-[13px] font-semibold text-[#0F172A] transition-colors hover:border-[#0E7490] hover:text-[#0E7490]"
          >
            <Phone className="h-3.5 w-3.5 text-[#0E7490]" aria-hidden="true" />
            <span>Контакты</span>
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
            className="border-t border-[#CBD5E1] bg-white xl:hidden"
          >
            <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3 sm:px-6" aria-label="Мобильное меню">
              <div className="mb-1 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F8FAFC] px-3 py-2 text-xs font-bold text-[#0F172A] sm:hidden">
                <span>{topPhone1}</span>
                <span>{topPhone2}</span>
              </div>
              <button
                type="button"
                onClick={() => scrollToSection('catalog')}
                className="flex cursor-pointer items-center gap-2 rounded-xl bg-[#ECFEFF] px-4 py-3 text-left text-[15px] font-bold text-[#0E7490]"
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
                        ? 'bg-[#ECFEFF] font-semibold text-[#0E7490]'
                        : 'text-[#0F172A] hover:bg-[#F1F5F9]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={() => scrollToSection('contacts')}
                className="flex cursor-pointer items-center gap-2 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-left text-[15px] font-bold text-[#0F172A] hover:bg-[#F1F5F9]"
              >
                <Phone className="h-4 w-4 text-[#0E7490]" aria-hidden="true" />
                <span>Контакты</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
