import type { ReactNode } from 'react';
import Reveal from './Reveal';
interface P { id: string; label: string; title: ReactNode; intro?: string; children: ReactNode; className?: string }
export default function Section({ id, label, title, intro, children, className = '' }: P) {
  return (
    <section id={id} className={`px-5 py-24 md:px-10 md:py-32 ${className}`}>
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="eyebrow">{label}</p>
          <h2 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.02] tracking-tight md:text-6xl">{title}</h2>
          {intro && <p className="mt-5 max-w-xl text-lg text-ink/70">{intro}</p>}
        </Reveal>
        <div className="mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  );
}
