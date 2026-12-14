import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import Section from './Section';
import Lightbox from './Lightbox';
import { categories, projects, type Project } from '../data';
export default function Portfolio() {
  const [cat, setCat] = useState('Tất cả');
  const [sel, setSel] = useState<Project | null>(null);
  const [lb, setLb] = useState<number | null>(null);
  const list = useMemo(() => (cat === 'Tất cả' ? projects : projects.filter((p) => p.cat === cat)), [cat]);
  useEffect(() => {
    document.body.style.overflow = sel ? 'hidden' : '';
    if (!sel) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && lb === null && setSel(null);
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [sel, lb]);
  return (
    <Section id="portfolio" label="Dự án" title="Sự kiện tiêu biểu" intro="Lọc theo loại sự kiện, sau đó mở dự án để xem toàn bộ hình ảnh.">
      <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Danh mục dự án">
        {categories.map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
            className={`rounded-full border px-5 py-2 text-sm font-medium transition ${cat === c ? 'border-pine bg-pine text-chalk' : 'border-ink/20 hover:border-ink'}`}>{c}</button>
        ))}
      </div>
      <motion.div layout className="grid gap-x-6 gap-y-14 md:grid-cols-12">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => {
            const wide = i % 3 === 0;
            return (
              <motion.article layout key={p.id} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5 }} className={wide ? 'md:col-span-7' : 'md:col-span-5'}>
                <button onClick={() => setSel(p)} className="group block w-full text-left">
                  <div className={`overflow-hidden ${wide ? 'aspect-[4/3]' : 'aspect-[4/3] md:aspect-[5/6]'}`}>
                    <img src={p.cover} alt={p.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm text-ink/60">{p.cat}, {p.date}</p>
                      <h3 className="mt-1 text-2xl font-bold">{p.title}</h3>
                    </div>
                    <ArrowUpRight className="mt-2 shrink-0 transition group-hover:rotate-45 group-hover:text-pine" />
                  </div>
                </button>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>
        {sel && (
          <motion.div className="fixed inset-0 z-50 overflow-y-auto bg-ink/80" role="dialog" aria-modal="true" aria-label={sel.title}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSel(null)}>
            <motion.div initial={{ y: 40 }} animate={{ y: 0 }} exit={{ y: 40 }} onClick={(e) => e.stopPropagation()}
              className="mx-auto my-6 max-w-5xl bg-chalk p-6 md:my-12 md:p-12">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="eyebrow">{sel.cat}</p>
                  <h3 className="mt-3 text-3xl font-bold md:text-5xl">{sel.title}</h3>
                </div>
                <button aria-label="Đóng dự án" className="round shrink-0" onClick={() => setSel(null)}><X size={20} /></button>
              </div>
              <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-ink/10 py-4 text-sm">
                <div><dt className="text-ink/50">Khách hàng</dt><dd className="font-medium">{sel.client}</dd></div>
                <div><dt className="text-ink/50">Thời gian</dt><dd className="font-medium">{sel.date}</dd></div>
              </dl>
              <p className="mt-6 max-w-2xl text-lg text-ink/75">{sel.desc}</p>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {sel.images.map((src, i) => (
                  <button key={src} onClick={() => setLb(i)} className={`group overflow-hidden ${i === 0 ? 'col-span-2 aspect-[16/9]' : 'aspect-[4/3]'}`}>
                    <img src={src} alt={`${sel.title}, ảnh ${i + 1}`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <Lightbox images={sel?.images ?? []} index={lb} onClose={() => setLb(null)} onChange={setLb} />
    </Section>
  );
}
