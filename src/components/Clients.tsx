import Section from './Section';
import Reveal from './Reveal';
import { clients } from '../data';
export default function Clients() {
  return (
    <Section id="clients" label="Đơn vị đồng hành" title="Doanh nghiệp, tổ chức đã tin tưởng" intro="Tên mẫu. Hãy thay bằng logo của đơn vị đã cho phép bạn hiển thị.">
      <Reveal className="grid grid-cols-2 gap-px bg-ink/10 md:grid-cols-4">
        {clients.map((c) => (
          <div key={c} className="grid h-28 place-items-center bg-chalk font-display text-lg font-bold text-ink/35 transition duration-300 hover:text-pine md:h-36">{c}</div>
        ))}
      </Reveal>
    </Section>
  );
}
