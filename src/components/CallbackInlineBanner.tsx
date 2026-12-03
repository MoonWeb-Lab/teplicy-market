import { useState, type FormEvent } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { formatBelarusPhoneInput, isValidBelarusPhone } from '../utils/phoneValidation';
import { submitLeadRequest } from '../utils/sendLead';

export function CallbackInlineBanner() {
  const { catalog, openPrivacy } = useCatalog();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+375');
  const [error, setError] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isValidBelarusPhone(phone)) {
      setError('Укажите номер в формате +375 (29) 160-68-46');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await submitLeadRequest({
        name: name.trim(),
        phone: phone.trim(),
        product: 'Подбор теплицы или поликарбоната',
        variant: 'Обратный звонок',
        details: 'Быстрая заявка со страницы каталога',
        paymentType: 'Консультация',
        pageUrl: window.location.href,
      });
      setSentSuccess(true);
      setName('');
      setPhone('+375');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : `Не удалось отправить заявку. Позвоните на ${catalog?.company.phones[0] ?? '+375 (29) 160-68-46'}.`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section data-surface="light" className="bg-[#F8FAFC] py-7 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-2xl bg-gradient-to-br from-[#0F172A] via-[#134E5E] to-[#0E7490] px-4 py-6 text-white shadow-md sm:rounded-3xl sm:px-9 sm:py-9">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
                Подберем модель под ваш участок
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#E2E8F0]">
                Оставьте номер телефона: подскажем оптимальный шаг дуг и толщину поликарбоната, рассчитаем стоимость доставки и график рассрочки.
              </p>
            </div>

            <div className="lg:col-span-7">
              {sentSuccess ? (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/12 p-5 text-white">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-6 w-6 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                    <p className="text-sm font-medium">
                      Заявка принята! Мы скоро свяжемся с вами
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSentSuccess(false)}
                    className="cursor-pointer rounded-xl bg-white/15 px-4 py-2 text-xs font-semibold text-white hover:bg-white/25"
                  >
                    Закрыть
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
                  <div className="grid gap-3 sm:grid-cols-3">
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ваше имя"
                      aria-label="Ваше имя"
                      className="rounded-xl border border-white/25 bg-white px-3.5 py-3 text-sm text-[#0F172A] placeholder:text-[#64748B]"
                    />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(formatBelarusPhoneInput(e.target.value, phone));
                        if (error) setError('');
                      }}
                      placeholder="+375 (29) 160-68-46"
                      aria-label="Номер телефона"
                      className="rounded-xl border border-white/25 bg-white px-3.5 py-3 text-sm text-[#0F172A] tabular-nums placeholder:text-[#64748B]"
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#D97706] px-4 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#B45309] disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>{loading ? 'Отправка...' : 'Подобрать'}</span>
                    </button>
                  </div>
                  {error && <p className="text-xs text-[#FDE68A]">{error}</p>}
                  <p className="text-[11px] text-[#CBD5E1]">
                    Отправляя заявку, вы соглашаетесь с{' '}
                    <button
                      type="button"
                      onClick={openPrivacy}
                      className="cursor-pointer underline hover:text-white"
                    >
                      Политикой конфиденциальности
                    </button>
                    .
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
