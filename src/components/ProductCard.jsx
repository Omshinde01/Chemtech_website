import { Link } from "react-router-dom";
import Reveal from "./Reveal";

// `to` is the product page, or the contact page for custom work. The whole card is the link.
export default function ProductCard({ product, accent, to, cta = "Specifications & details", as: Heading = "h3", index = 0 }) {
  return (
    <Reveal as="article" delay={(index % 3) * 0.08} className="a-card group relative flex flex-col overflow-hidden rounded-xl p-6 hover:shadow-[0_8px_32px_rgba(0,0,0,.32)]" style={{ "--accent": accent }}>
      <span aria-hidden="true" className="a-solid absolute left-0 top-0 h-0.5 w-[28%] opacity-50 transition-all duration-500 group-focus-within:w-full group-focus-within:opacity-100 group-hover:w-full group-hover:opacity-100" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,var(--accent),transparent_65%)] opacity-0 transition-opacity duration-300 group-hover:opacity-[.08]" />
      <span className="a-chip mb-3 self-start rounded px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">{product.tag}</span>
      <Heading className="mb-2 text-[17px] font-bold text-[#E8EFF8]">
        <Link to={to} className="after:absolute after:inset-0">{product.title}</Link>
      </Heading>
      <p className="mb-4 text-[13px] leading-relaxed text-[#8BAEC9]">{product.summary}</p>
      <dl className="mb-4 rounded-md border border-white/5 bg-black/20 px-2.5 py-2 text-xs leading-relaxed">
        {Object.entries(product.specs).slice(0, 2).map(([k, v]) => (
          <div key={k} className="flex justify-between gap-3">
            <dt className="text-[#7A9BB8]">{k}</dt>
            <dd className="text-right font-semibold text-[#C8D8E8]">{v}</dd>
          </div>
        ))}
      </dl>
      <span aria-hidden="true" className="a-text mt-auto text-[13px] font-semibold transition-transform duration-300 group-hover:translate-x-1">{cta} →</span>
    </Reveal>
  );
}
