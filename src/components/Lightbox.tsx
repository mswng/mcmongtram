import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
interface P { images: string[]; index: number | null; onClose: () => void; onChange: (i: number) => void }
export default function Lightbox({ images, index, onClose, onChange }: P) {
  useEffect(() => {
    const i = index;
    if (i === null) return;
    const n = images.length;
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChange((i + 1) % n);
      if (e.key === 'ArrowLeft') onChange((i - 1 + n) % n);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [index, images.length, onClose, onChange]);
  const n = images.length;
  return (
    <AnimatePresence>
      {index !== null && (
        <motion.div className="fixed inset-0 z-[60] grid place-items-center bg-ink/95 p-4" role="dialog" aria-modal="true" aria-label="Xem ảnh"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <button aria-label="Đóng" className="absolute right-4 top-4 text-chalk" onClick={onClose}><X size={32} /></button>
          <button aria-label="Trước" className="absolute left-3 text-chalk md:left-8" onClick={(e) => { e.stopPropagation(); onChange((index - 1 + n) % n); }}><ChevronLeft size={40} /></button>
          <motion.img key={index} src={images[index]} alt={`Ảnh ${index + 1} / ${n}`} className="max-h-[88vh] max-w-[88vw] object-contain"
            initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35 }} onClick={(e) => e.stopPropagation()} />
          <button aria-label="Sau" className="absolute right-3 text-chalk md:right-8" onClick={(e) => { e.stopPropagation(); onChange((index + 1) % n); }}><ChevronRight size={40} /></button>
          <p className="absolute bottom-4 text-sm text-chalk/60">{index + 1} / {n}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
