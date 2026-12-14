import { useState } from 'react';
import Section from './Section';
import Reveal from './Reveal';
import Lightbox from './Lightbox';
import { gallery } from '../data';
export default function Gallery() {
  const [i, setI] = useState<number | null>(null);
  return (
    <Section id="gallery" label="Thư viện ảnh" title="Trên sân khấu và hậu trường" intro="Phong cách cho đêm tiệc trang trọng và ngày hội ngoài trời. Bấm vào ảnh để phóng to.">
      <div className="columns-2 gap-3 md:columns-3 md:gap-5">
        {gallery.map((g, n) => (
          <Reveal key={g.src} delay={(n % 3) * 0.05} className="mb-3 md:mb-5">
            <button onClick={() => setI(n)} className="group block w-full overflow-hidden" style={{ aspectRatio: g.ratio }} aria-label={`Mở ảnh ${n + 1}`}>
              <img src={g.src} alt={`Ảnh thư viện ${n + 1}`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            </button>
          </Reveal>
        ))}
      </div>
      <Lightbox images={gallery.map((g) => g.src)} index={i} onClose={() => setI(null)} onChange={setI} />
    </Section>
  );
}
