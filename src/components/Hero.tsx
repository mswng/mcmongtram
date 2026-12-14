import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Counter from './Counter';
import { img, site, stats } from '../data';
const up = (d: number) => ({ initial: { opacity: 0, y: 36 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: d, ease: 'easeOut' as const } });
export default function Hero() {
  return (
    <section id="top" className="overflow-hidden px-5 pb-20 pt-32 md:px-10 md:pt-36">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:items-end">
        <div className="relative z-10 lg:col-span-9 lg:row-start-1">
          <motion.p {...up(0)} className="eyebrow">{site.title}</motion.p>
          <motion.h1 {...up(0.12)} className="mt-6 text-[clamp(4.2rem,15vw,12.5rem)] font-extrabold leading-[.84] tracking-tighter text-pine">
            {site.first}<br />{site.last}
          </motion.h1>
          <motion.p {...up(0.3)} className="mt-8 max-w-md text-lg leading-relaxed text-ink/75">{site.intro}</motion.p>
          <motion.div {...up(0.42)} className="mt-9 flex flex-wrap gap-3">
            <a href="#contact" className="btn btn-dark">Liên hệ ngay <ArrowUpRight size={18} /></a>
            <a href="#portfolio" className="btn btn-line">Xem dự án</a>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:max-w-none">
          <div className="aspect-[4/5] overflow-hidden rounded-t-full bg-pine/10">
            <img src={img('portrait-hero', 1000, 1250)} alt={`Chân dung ${site.name}`} className="h-full w-full object-cover" />
          </div>
        </motion.div>
      </div>
      <dl className="mx-auto mt-16 grid max-w-7xl grid-cols-3 border-t border-ink/15 pt-8">
        {stats.map((s) => (
          <div key={s.label}>
            <dd className="font-display text-4xl font-bold text-pine md:text-6xl"><Counter to={s.value} suffix={s.suffix} /></dd>
            <dt className="mt-1 text-sm text-ink/60">{s.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
