import { links, site } from '../data';
export default function Footer() {
  return (
    <footer className="bg-ink px-5 py-14 text-chalk md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-3xl font-extrabold">{site.name}</p>
          <p className="mt-2 text-chalk/60">{site.title}</p>
        </div>
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {links.map((l) => <li key={l.href}><a href={l.href} className="text-chalk/80 hover:text-saffron">{l.label}</a></li>)}
        </ul>
        <ul className="flex gap-5">
          {site.socials.map((s) => <li key={s.label}><a href={s.href} aria-label={s.label} className="hover:text-saffron"><s.icon size={22} /></a></li>)}
        </ul>
      </div>
      <p className="mx-auto mt-10 max-w-7xl border-t border-chalk/15 pt-6 text-sm text-chalk/50">© {new Date().getFullYear()} {site.name}. Bảo lưu mọi quyền.</p>
    </footer>
  );
}
