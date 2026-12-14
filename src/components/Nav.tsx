import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { links, site } from '../data';
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${scrolled || open ? 'bg-chalk/90 py-3 shadow-[0_1px_0_rgba(18,32,28,.08)] backdrop-blur' : 'py-6'}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-10" aria-label="Menu chính">
        <a href="#top" className="font-display text-xl font-extrabold tracking-tight text-pine">{site.name}</a>
        <ul className="hidden items-center gap-9 lg:flex">
          {links.map((l) => <li key={l.href}><a href={l.href} className="link-u">{l.label}</a></li>)}
        </ul>
        <a href="#contact" className="btn btn-dark hidden lg:inline-flex">Đặt lịch</a>
        <button aria-label={open ? 'Đóng menu' : 'Mở menu'} aria-expanded={open} className="lg:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden px-5 lg:hidden">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} onClick={() => setOpen(false)} className="block border-b border-ink/10 py-4 font-display text-2xl font-bold">{l.label}</a></li>
            ))}
            <li className="py-6"><a href="#contact" onClick={() => setOpen(false)} className="btn btn-dark w-full">Đặt lịch</a></li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
