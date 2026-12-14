import Section from './Section';
import Carousel from './Carousel';
import { testimonials } from '../data';
export default function Testimonials() {
  return (
    <Section id="testimonials" label="Phản hồi" title="Ban tổ chức nói gì" className="bg-pine/[.07]">
      <Carousel>
        {testimonials.map((t, i) => (
          <figure key={i} className="flex w-[85vw] shrink-0 snap-start flex-col justify-between bg-chalk p-8 sm:w-[420px] md:p-10">
            <blockquote className="font-display text-xl leading-snug md:text-2xl">{t.quote}</blockquote>
            <figcaption className="mt-8 border-t border-ink/10 pt-4">
              <p className="font-semibold">{t.name}</p>
              <p className="text-sm text-ink/60">{t.role}</p>
            </figcaption>
          </figure>
        ))}
      </Carousel>
    </Section>
  );
}
