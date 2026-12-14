import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, X } from 'lucide-react';
import Section from './Section';
import Carousel from './Carousel';
import { videos, type Video } from '../data';
export default function Videos() {
  const [v, setV] = useState<Video | null>(null);
  useEffect(() => {
    if (!v) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setV(null);
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [v]);
  return (
    <Section id="videos" label="Video" title="Xem trực tiếp trên sân khấu" intro="Những đoạn clip từ sự kiện thực tế. Bấm vào clip để phát." className="bg-pine text-chalk [&_p]:!text-chalk/70 [&_.eyebrow]:!text-saffron [&_.round]:!border-chalk/30 [&_.round:hover]:!bg-chalk [&_.round:hover]:!text-ink">
      <Carousel>
        {videos.map((x) => (
          <button key={x.id} onClick={() => setV(x)} className="group w-[78vw] shrink-0 snap-start text-left sm:w-[420px]">
            <div className="relative aspect-video overflow-hidden">
              <img src={x.thumb} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 grid place-items-center bg-ink/30 transition group-hover:bg-ink/10">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-saffron text-ink transition group-hover:scale-110"><Play fill="currentColor" size={22} /></span>
              </span>
              <span className="absolute bottom-3 right-3 bg-ink/80 px-2 py-1 text-xs">{x.length}</span>
            </div>
            <p className="mt-3 font-display text-lg font-semibold !text-chalk">{x.title}</p>
          </button>
        ))}
      </Carousel>
      <AnimatePresence>
        {v && (
          <motion.div className="fixed inset-0 z-50 grid place-items-center bg-ink/90 p-4" role="dialog" aria-modal="true" aria-label={v.title}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setV(null)}>
            <button aria-label="Đóng video" className="absolute right-4 top-4 text-chalk" onClick={() => setV(null)}><X size={32} /></button>
            <motion.div initial={{ scale: 0.94 }} animate={{ scale: 1 }} className="aspect-video w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <iframe className="h-full w-full" title={v.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen
                src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1&rel=0`} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
