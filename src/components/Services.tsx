import Section from './Section';
import Reveal from './Reveal';
import { services } from '../data';
export default function Services() {
  return (
    <Section id="services" label="Dịch vụ" title="Các hình thức hợp tác" className="bg-ink text-chalk [&_.eyebrow]:!text-saffron [&_h2+p]:!text-chalk/70">
      <div className="grid gap-px bg-chalk/15 md:grid-cols-2">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.06} className="group bg-ink p-8 transition hover:bg-pine md:p-12">
            <s.icon className="text-saffron" size={34} strokeWidth={1.5} />
            <h3 className="mt-8 text-2xl font-bold md:text-3xl">{s.title}</h3>
            <p className="mt-3 max-w-sm text-chalk/70">{s.text}</p>
            <a href="#contact" className="btn btn-gold mt-8">Tìm hiểu thêm</a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
