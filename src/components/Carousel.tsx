import { useRef, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
/** Children should carry `snap-start shrink-0` and a width. */
export default function Carousel({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.8, behavior: 'smooth' });
  return (
    <div>
      <div ref={ref} className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">{children}</div>
      <div className="mt-6 flex gap-3">
        <button aria-label="Trước" className="round" onClick={() => go(-1)}><ChevronLeft size={20} /></button>
        <button aria-label="Sau" className="round" onClick={() => go(1)}><ChevronRight size={20} /></button>
      </div>
    </div>
  );
}
