import Section from './Section';
import Reveal from './Reveal';
import { about } from '../data';
export default function About() {
  return (
    <Section id="about" label="Giới thiệu" title="Người làm chủ sân khấu">
      <div className="grid gap-20 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="group aspect-[4/5] overflow-hidden">
            <img src={about.portrait} alt="Chân dung" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
          </div>
        </Reveal>
        <div className="lg:col-span-7">
          <Reveal className="space-y-5 text-lg leading-relaxed text-ink/75">{about.story.map((p) => <p key={p}>{p}</p>)}</Reveal>
          <Reveal delay={0.1} className="mt-10">
            <h3 className="text-xl font-bold">Thế mạnh</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {about.strengths.map((s) => <li key={s} className="rounded-full border border-pine/30 px-4 py-2 text-sm text-pine">{s}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={0.15} className="mt-10">
            <h3 className="text-xl font-bold">Cách tôi làm việc</h3>
            <ul className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
              {about.highlights.map((h) => <li key={h} className="py-4 text-ink/80">{h}</li>)}
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
