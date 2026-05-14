import Image from "next/image";
import { ArrowUpRight, CalendarDays, HeartHandshake, Mail, Moon, Sparkles, Wand2 } from "lucide-react";
import { Button } from "@/components/Button";
import { SectionTitle } from "@/components/SectionTitle";
import { rituals, services } from "@/data/site";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-ink bg-veil">
      <header className="fixed left-0 right-0 top-0 z-40 border-b border-white/10 bg-ink/70 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#inicio" className="flex items-center gap-3">
            <Image src="/brand/yiceia-mark.svg" alt="Yiceia" width={44} height={44} className="rounded-full" />
            <div><p className="font-serif text-xl tracking-wide">Yiceia</p><p className="-mt-1 text-[10px] uppercase tracking-[.28em] text-mist/70">Libertad Molina</p></div>
          </a>
          <nav className="hidden items-center gap-8 text-sm text-mist md:flex">
            <a href="#metodo" className="hover:text-gold">Método</a><a href="#servicios" className="hover:text-gold">Servicios</a><a href="#rituales" className="hover:text-gold">Rituales</a><a href="#contacto" className="hover:text-gold">Contacto</a>
          </nav>
          <Button className="bg-bone text-ink hover:bg-gold">Reservar</Button>
        </div>
      </header>

      <section id="inicio" className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-5 pb-20 pt-32 lg:grid-cols-[1.05fr_.95fr]">
        <div className="relative z-10">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs uppercase tracking-[.25em] text-gold"><Sparkles size={14}/> Tarot · guía · procesos</div>
          <h1 className="font-serif text-6xl leading-[.88] tracking-tight text-bone md:text-8xl">Vuelve a tu verdad.</h1>
          <p className="mt-8 max-w-2xl text-lg leading-9 text-mist/85">Una experiencia espiritual premium para quienes sienten que ha llegado el momento de comprender sus señales, cerrar ciclos y caminar con una dirección más limpia, honesta y consciente.</p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row"><Button className="bg-gold text-ink shadow-glow hover:bg-bone">Solicitar lectura <ArrowUpRight className="ml-2" size={18}/></Button><Button href="#metodo" className="border border-white/15 bg-white/5 text-bone hover:border-gold/50">Ver el proceso</Button></div>
          <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 text-center"><Stat n="51" t="publicaciones"/><Stat n="149" t="seguidores"/><Stat n="207" t="seguidos"/></div>
        </div>
        <div className="relative">
          <div className="absolute -inset-10 rounded-full bg-gold/10 blur-3xl" />
          <div className="relative rounded-[2.5rem] border border-white/10 bg-white/5 p-4 shadow-premium backdrop-blur-xl">
            <div className="overflow-hidden rounded-[2rem] bg-smoke">
              <Image src="/inspiration/instagram-01.jpg" alt="Estilo visual Yiceia" width={700} height={1000} className="h-[620px] w-full object-cover opacity-80" priority />
            </div>
            <div className="absolute bottom-8 left-8 right-8 rounded-3xl border border-white/10 bg-ink/70 p-5 backdrop-blur-xl"><p className="font-serif text-3xl">Artesana del alma</p><p className="mt-2 text-sm leading-6 text-mist">Lecturas simbólicas, limpiezas energéticas y procesos para volver al centro.</p></div>
          </div>
        </div>
      </section>

      <section id="metodo" className="border-y border-white/10 bg-bone py-24 text-ink">
        <div className="mx-auto max-w-7xl px-5">
          <p className="mb-3 text-xs font-bold uppercase tracking-[.35em] text-ember">El método Yiceia</p>
          <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]"><h2 className="font-serif text-5xl leading-none md:text-7xl">No es adivinar. Es recordar.</h2><div className="grid gap-4 md:grid-cols-3"><Pillar icon={<Moon/>} title="Escucha" text="Se abre el campo simbólico y se observan las señales reales del momento."/><Pillar icon={<Wand2/>} title="Limpieza" text="Se ordena lo que pesa: miedos, lazos, repeticiones y bloqueos."/><Pillar icon={<HeartHandshake/>} title="Camino" text="Sales con claridad, integración y pasos concretos para avanzar."/></div></div>
        </div>
      </section>

      <section id="servicios" className="mx-auto max-w-7xl px-5 py-28">
        <SectionTitle eyebrow="Servicios" title="Lecturas y procesos con estética ritual, clara y profesional" text="Una propuesta preparada para convertir visitas en reservas, transmitir confianza y elevar la percepción de valor de la marca." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{services.map((s) => <article key={s.title} className="card rounded-[2rem] p-7 transition hover:-translate-y-1 hover:border-gold/40"><p className="mb-8 text-xs uppercase tracking-[.3em] text-gold">{s.price}</p><h3 className="font-serif text-3xl">{s.title}</h3><p className="mt-5 text-sm leading-7 text-mist/80">{s.text}</p></article>)}</div>
      </section>

      <section id="rituales" className="bg-smoke/70 py-28">
        <div className="mx-auto max-w-7xl px-5"><SectionTitle eyebrow="Universo visual" title="Tarot, sombra, fuego, guía y camino" />
          <div className="grid gap-5 md:grid-cols-3">
            {["/inspiration/instagram-02.jpg","/inspiration/instagram-03.jpg","/inspiration/instagram-04.jpg"].map((src, i) => <div key={src} className="group relative h-[460px] overflow-hidden rounded-[2rem] border border-white/10"><Image src={src} alt="Inspiración visual" fill className="object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-90"/><div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent"/><p className="absolute bottom-6 left-6 font-serif text-4xl">{rituals[i]}</p></div>)}
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-3">{rituals.map(r => <span key={r} className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-mist">{r}</span>)}</div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-28 lg:grid-cols-2">
        <div className="rounded-[2.5rem] border border-white/10 bg-white/5 p-8"><Image src="/brand/yiceia-mark.svg" alt="Logo Yiceia" width={120} height={120}/><h2 className="mt-8 font-serif text-5xl">Identidad premium incluida</h2><p className="mt-5 leading-8 text-mist/80">Logo vectorial, paleta cromática, copywriting, estructura comercial, secciones de conversión y estética inspirada en el Instagram de Libertad: blanco ritual, negro profundo, rosa suave, dorado y energía artesanal.</p></div>
        <div id="contacto" className="rounded-[2.5rem] bg-bone p-8 text-ink"><p className="text-xs font-bold uppercase tracking-[.35em] text-ember">Contacto</p><h2 className="mt-4 font-serif text-5xl">Agenda tu lectura</h2><p className="mt-5 leading-8 text-ink/70">Escríbeme y cuéntame qué necesitas mirar: amor, camino, bloqueo, ancestros, energía o decisión importante.</p><div className="mt-8 space-y-4"><a className="flex items-center gap-3 rounded-2xl bg-ink px-5 py-4 text-bone" href="mailto:yiceia.nihal@gmail.com"><Mail size={18}/> yiceia.nihal@gmail.com</a><a className="flex items-center gap-3 rounded-2xl border border-ink/10 px-5 py-4" href="#"><CalendarDays size={18}/> Abrir agenda / WhatsApp</a></div></div>
      </section>
    </main>
  );
}
function Stat({ n, t }: { n: string; t: string }) { return <div className="glass rounded-3xl p-4"><p className="font-serif text-3xl text-gold">{n}</p><p className="text-xs uppercase tracking-[.2em] text-mist/70">{t}</p></div>; }
function Pillar({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) { return <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-sm"> <div className="mb-6 text-ember">{icon}</div><h3 className="font-serif text-3xl">{title}</h3><p className="mt-4 text-sm leading-7 text-ink/65">{text}</p></div>; }
