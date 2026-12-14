import { useState, type FormEvent, type ReactNode } from 'react';
import { CheckCircle2, Loader2, Mail, MapPin, Phone } from 'lucide-react';
import Reveal from './Reveal';
import { site } from '../data';
type F = { name: string; email: string; phone: string; message: string };
const empty: F = { name: '', email: '', phone: '', message: '' };
const validate = (f: F) => {
  const e: Partial<F> = {};
  if (f.name.trim().length < 2) e.name = 'Vui lòng nhập tên của bạn.';
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Vui lòng nhập email hợp lệ.';
  if (f.phone && !/^[+\d][\d\s().-]{6,}$/.test(f.phone)) e.phone = 'Vui lòng nhập số điện thoại hợp lệ.';
  if (f.message.trim().length < 10) e.message = 'Hãy mô tả sự kiện (tối thiểu 10 ký tự).';
  return e;
};
const input = 'mt-2 w-full border-0 border-b border-chalk/30 bg-transparent py-3 text-lg text-chalk placeholder:text-chalk/30 focus:border-saffron focus:outline-none';
function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm text-chalk/70">{label}</span>
      {children}
      {error && <span role="alert" className="mt-1 block text-sm text-saffron">{error}</span>}
    </label>
  );
}
export default function Contact() {
  const [f, setF] = useState<F>(empty);
  const [err, setErr] = useState<Partial<F>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const set = (k: keyof F) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const v = validate(f);
    setErr(v);
    if (Object.keys(v).length) return;
    setStatus('sending');
    // TODO: send `f` to your backend / Formspree / Resend here.
    await new Promise((r) => setTimeout(r, 900));
    setStatus('sent');
    setF(empty);
  };
  return (
    <section id="contact" className="bg-pine px-5 py-24 text-chalk md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow !text-saffron">Liên hệ</p>
          <h2 className="mt-5 text-4xl font-bold leading-[1.02] tracking-tight md:text-6xl">Sắp tổ chức sự kiện? Cho tôi biết ngày nhé.</h2>
          <p className="mt-5 max-w-md text-lg text-chalk/70">Gửi ngày, địa điểm và hình thức chương trình. Tôi sẽ phản hồi lịch trống và các câu hỏi cần trao đổi.</p>
          <ul className="mt-10 space-y-4 text-lg">
            <li><a href={`mailto:${site.email}`} className="flex items-center gap-4 hover:text-saffron"><Mail size={20} />{site.email}</a></li>
            <li><a href={`tel:${site.phone.replace(/\s/g, '')}`} className="flex items-center gap-4 hover:text-saffron"><Phone size={20} />{site.phone}</a></li>
            <li className="flex items-center gap-4"><MapPin size={20} />{site.location}</li>
          </ul>
          <div className="mt-10 flex gap-3">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label} className="grid h-12 w-12 place-items-center rounded-full border border-chalk/30 transition hover:bg-saffron hover:text-ink"><s.icon size={20} /></a>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          {status === 'sent' ? (
            <div className="flex h-full flex-col items-start justify-center gap-4" role="status">
              <CheckCircle2 size={48} className="text-saffron" />
              <h3 className="text-3xl font-bold">Đã gửi tin nhắn</h3>
              <p className="text-chalk/70">Cảm ơn bạn. Tôi sẽ sớm phản hồi qua email.</p>
              <button className="btn btn-gold" onClick={() => setStatus('idle')}>Gửi tin nhắn khác</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-7">
              <Field label="Họ và tên" error={err.name}><input className={input} value={f.name} onChange={set('name')} autoComplete="name" placeholder="Tên của bạn" /></Field>
              <div className="grid gap-7 sm:grid-cols-2">
                <Field label="Email" error={err.email}><input className={input} type="email" value={f.email} onChange={set('email')} autoComplete="email" placeholder="you@company.com" /></Field>
                <Field label="Số điện thoại (không bắt buộc)" error={err.phone}><input className={input} type="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" placeholder="+00 000 000 000" /></Field>
              </div>
              <Field label="Về sự kiện của bạn" error={err.message}><textarea className={`${input} resize-none`} rows={4} value={f.message} onChange={set('message')} placeholder="Ngày, địa điểm, số khách, hình thức" /></Field>
              <button type="submit" disabled={status === 'sending'} className="btn btn-gold w-full sm:w-auto">
                {status === 'sending' ? <><Loader2 className="animate-spin" size={18} />Đang gửi</> : 'Gửi tin nhắn'}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
