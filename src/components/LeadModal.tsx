import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, PhoneCall, X } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { SPRING_SNAPPY } from '../lib/motion';
import { formatBelarusPhoneInput, isValidBelarusPhone } from '../utils/phoneValidation';
import { submitLeadRequest } from '../utils/sendLead';

export function LeadModal() {
  const { orderModalDraft, closeOrderModal, catalog, openPrivacy } = useCatalog();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+375');
  const [comment, setComment] = useState('');
  const [paymentMode, setPaymentMode] = useState<'full' | 'installment'>('full');
  const [consent, setConsent] = useState(true);
  const [phoneError, setPhoneError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (orderModalDraft) {
      setPaymentMode(orderModalDraft.isInstallment ? 'installment' : 'full');
      setPhoneError('');
      setSubmitError('');
      setSentSuccess(false);
      setConsent(true);
      setTimeout(() => phoneInputRef.current?.focus(), 60);
    }
  }, [orderModalDraft]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && orderModalDraft) {
        closeOrderModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [orderModalDraft, closeOrderModal]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!orderModalDraft || !consent) return;

    if (!isValidBelarusPhone(phone)) {
      setPhoneError('Введите номер в формате +375 (29) 160-68-46');
      phoneInputRef.current?.focus();
      return;
    }

    setPhoneError('');
    setSubmitError('');
    setSubmitting(true);

    const priceText = orderModalDraft.price ? `${orderModalDraft.price} руб.` : 'Цена по запросу';
    const colorPart = orderModalDraft.color ? `, цвет: ${orderModalDraft.color}` : '';
    const details = `${orderModalDraft.variantLabel}${colorPart}${comment.trim() ? ` | Комментарий: ${comment.trim()}` : ''}`;

    try {
      await submitLeadRequest({
        name: name.trim(),
        phone: phone.trim(),
        product: orderModalDraft.productTitle,
        variant: orderModalDraft.variantLabel,
        details,
        paymentType:
          paymentMode === 'installment'
            ? 'Рассрочка 0% (50% / 25% / 25%)'
            : 'Оплата после доставки на адрес',
        totalPrice: priceText,
        pageUrl: window.location.href,
      });

      setSentSuccess(true);
      setName('');
      setPhone('+375');
      setComment('');
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Ошибка отправки. Позвоните по номеру +375 (29) 160-68-46.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const price = orderModalDraft?.price ?? null;
  const firstPay = price ? Math.round(price * 0.5) : null;
  const nextPay = price && firstPay !== null ? Math.round((price - firstPay) / 2) : null;

  return (
    <AnimatePresence>
      {orderModalDraft && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lead-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeOrderModal}
            className="fixed inset-0 touch-none bg-[#0F172A]/60"
          />

          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            transition={SPRING_SNAPPY}
            className="relative z-10 max-h-[90vh] w-full max-w-md overflow-y-auto overscroll-contain rounded-2xl border border-[#CBD5E1] bg-white p-5 shadow-2xl sm:p-6"
          >
            <button
              type="button"
              onClick={closeOrderModal}
              aria-label="Закрыть окно"
              className="absolute right-4 top-4 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A]"
            >
              <X className="h-5 w-5" />
            </button>

            {sentSuccess ? (
              <div className="py-6 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#ECFEFF] text-[#0E7490]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 id="lead-modal-title" className="font-display text-lg font-bold text-[#0F172A] sm:text-xl">
                  Заявка принята! Мы скоро свяжемся с вами
                </h3>
                <button
                  type="button"
                  onClick={closeOrderModal}
                  className="mt-5 w-full cursor-pointer rounded-xl bg-[#0E7490] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#155E75]"
                >
                  Закрыть
                </button>
              </div>
            ) : (
              <div>
                <h3 id="lead-modal-title" className="font-display pr-8 text-xl font-bold text-[#0F172A]">
                  {orderModalDraft.productTitle}
                </h3>
                <div className="mt-2 rounded-xl bg-[#F1F5F9] px-3.5 py-2.5 text-sm text-[#475569]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-[#0F172A]">
                      {orderModalDraft.variantLabel}
                      {orderModalDraft.color ? ` · ${orderModalDraft.color}` : ''}
                    </span>
                    <span className="font-display font-bold text-[#0E7490] tabular-nums">
                      {price ? `${price} руб.` : 'Цена по запросу'}
                    </span>
                  </div>
                  {paymentMode === 'installment' && price && firstPay !== null && nextPay !== null && (
                    <p className="mt-1 text-xs text-[#0E7490] tabular-nums">
                      Рассрочка 0%: {firstPay} р. после доставки на адрес, затем {nextPay} р. и {nextPay} р.
                    </p>
                  )}
                </div>

                <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3.5">
                  {price !== null && (
                    <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#F1F5F9] p-1">
                      <button
                        type="button"
                        onClick={() => setPaymentMode('full')}
                        className={`cursor-pointer rounded-lg px-1.5 py-1.5 text-[11px] font-semibold transition-colors sm:text-xs ${
                          paymentMode === 'full'
                            ? 'bg-white text-[#0F172A] shadow-xs'
                            : 'text-[#475569] hover:text-[#0F172A]'
                        }`}
                      >
                        После доставки на адрес
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMode('installment')}
                        className={`cursor-pointer rounded-lg py-1.5 text-xs font-semibold transition-colors ${
                          paymentMode === 'installment'
                            ? 'bg-[#0E7490] text-white shadow-xs'
                            : 'text-[#475569] hover:text-[#0F172A]'
                        }`}
                      >
                        Рассрочка 0% (3 мес.)
                      </button>
                    </div>
                  )}

                  <div>
                    <label htmlFor="modal-lead-name" className="mb-1 block text-xs font-semibold text-[#475569]">
                      Ваше имя
                    </label>
                    <input
                      id="modal-lead-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Например, Николай"
                      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0E7490]"
                    />
                  </div>

                  <div>
                    <label htmlFor="modal-lead-phone" className="mb-1 block text-xs font-semibold text-[#475569]">
                      Телефон для связи *
                    </label>
                    <input
                      ref={phoneInputRef}
                      id="modal-lead-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(formatBelarusPhoneInput(e.target.value, phone));
                        if (phoneError) setPhoneError('');
                      }}
                      placeholder="+375 (29) 160-68-46"
                      aria-invalid={Boolean(phoneError)}
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#0F172A] tabular-nums placeholder:text-[#94A3B8] ${
                        phoneError ? 'border-red-500 bg-red-50/40' : 'border-[#CBD5E1] bg-white focus:border-[#0E7490]'
                      }`}
                    />
                    {phoneError && <p className="mt-1 text-xs text-red-600">{phoneError}</p>}
                  </div>

                  <div>
                    <label htmlFor="modal-lead-comment" className="mb-1 block text-xs font-semibold text-[#475569]">
                      Город или вопрос (необязательно)
                    </label>
                    <input
                      id="modal-lead-comment"
                      type="text"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Например, доставка в Бобруйск + монтаж"
                      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0E7490]"
                    />
                  </div>

                  <label className="flex cursor-pointer items-start gap-2 text-xs text-[#475569]">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-[#CBD5E1] accent-[#0E7490]"
                    />
                    <span>
                      Согласен с{' '}
                      <button
                        type="button"
                        onClick={openPrivacy}
                        className="cursor-pointer font-semibold text-[#0E7490] underline"
                      >
                        Политикой конфиденциальности
                      </button>
                    </span>
                  </label>

                  {submitError && (
                    <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                      <p>{submitError}</p>
                      <a
                        href={`tel:${(catalog?.company.phones[0] ?? '+375291606846').replace(/[^+\d]/g, '')}`}
                        className="mt-1 inline-block font-semibold underline"
                      >
                        Позвонить: {catalog?.company.phones[0] ?? '+375 (29) 160-68-46'}
                      </a>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting || !consent}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#D97706] px-4 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#B45309] disabled:opacity-60"
                  >
                    <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    <span>{submitting ? 'Отправка...' : 'Оставить заявку'}</span>
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
