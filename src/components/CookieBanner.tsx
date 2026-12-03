import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Cookie, X } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { SPRING_SNAPPY } from '../lib/motion';

const COOKIE_KEY = 'teplicy_market_cookie_v1';

export function CookieBanner() {
  const { openPrivacy } = useCatalog();
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    try {
      if (!localStorage.getItem(COOKIE_KEY)) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const accept = (mode: 'all' | 'necessary') => {
    try {
      localStorage.setItem(COOKIE_KEY, mode);
    } catch {
      // ignore
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          transition={SPRING_SNAPPY}
          aria-label="Уведомление об использовании файлов cookie"
          className="fixed bottom-3 left-3 right-3 z-40 sm:bottom-4 sm:left-auto sm:right-6 sm:max-w-md"
        >
          <div className="rounded-2xl border border-[#334155] bg-[#0F172A] p-3.5 text-white shadow-2xl sm:p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0E7490] text-[#22D3EE]">
                  <Cookie className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-display text-xs font-bold sm:text-sm">Файлы cookie</span>
              </div>
              <button
                type="button"
                onClick={() => accept('necessary')}
                aria-label="Закрыть уведомление о cookie"
                className="cursor-pointer rounded-lg p-1 text-[#94A3B8] transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
              Мы сохраняем cookie и выбранные позиции заказа в браузере для удобства работы с сайтом.
            </p>
            <button
              type="button"
              onClick={openPrivacy}
              className="mt-1 inline-block cursor-pointer text-left text-xs font-semibold text-[#22D3EE] underline underline-offset-2 hover:text-white"
            >
              Политика конфиденциальности (Закон РБ № 99-З)
            </button>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => accept('all')}
                className="cursor-pointer rounded-xl bg-[#0E7490] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#155E75]"
              >
                Принять все
              </button>
              <button
                type="button"
                onClick={() => accept('necessary')}
                className="cursor-pointer rounded-xl border border-[#334155] bg-white/5 px-3 py-2 text-xs font-semibold text-[#E2E8F0] transition-colors hover:bg-white/10"
              >
                Только нужные
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
