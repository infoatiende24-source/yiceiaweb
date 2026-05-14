export function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <div className="mx-auto mb-12 max-w-3xl text-center"><p className="mb-3 text-xs font-bold uppercase tracking-[0.35em] text-gold">{eyebrow}</p><h2 className="font-serif text-4xl leading-tight text-bone md:text-6xl">{title}</h2>{text && <p className="mt-5 text-base leading-8 text-mist/80">{text}</p>}</div>;
}
