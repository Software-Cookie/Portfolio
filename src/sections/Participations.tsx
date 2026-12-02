import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { ArrowRight, Award, Code, Layers } from '../components/Icons'
import { participations, sections, type Participation } from '../content'

const isHackathon = (x: Participation) => /hack|buildathon/i.test(x.type)

// Designed cover colours per kind of event (used when no photo is uploaded).
const tone = (x: Participation) =>
  isHackathon(x)
    ? 'from-[#1d4ed8] via-brand to-sky'
    : /workshop/i.test(x.type)
      ? 'from-[#0f766e] via-[#14b8a6] to-[#7dd3fc]'
      : 'from-[#4338ca] via-[#6366f1] to-[#93c5fd]'

const KindIcon = ({ x, size }: { x: Participation; size: number }) =>
  isHackathon(x) ? <Code size={size} /> : /workshop/i.test(x.type) ? <Layers size={size} /> : <Award size={size} />

function Cover({ x }: { x: Participation }) {
  const [month, year] = x.date.split(/\s+/)
  return (
    <div className="relative aspect-[16/9] overflow-hidden rounded-xl">
      {x.image ? (
        <div className="relative h-full w-full bg-soft">
          {/* Event banners come in any shape (often very wide): show the whole image, over a blurred copy that fills the frame. */}
          <img src={x.image} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 h-full w-full scale-125 object-cover opacity-60 blur-2xl" />
          <img
            src={x.image}
            alt={`${x.title} — ${x.organizer}`}
            loading="lazy"
            decoding="async"
            className="relative h-full w-full object-contain transition duration-700 ease-smooth group-hover:scale-[1.03]"
          />
        </div>
      ) : (
        <div className={`relative h-full w-full bg-gradient-to-br ${tone(x)}`}>
          {/* faint grid + glow, purely decorative */}
          <div
            aria-hidden
            className="absolute inset-0 opacity-25 [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_70%_30%,black_10%,transparent_70%)]"
          />
          <div aria-hidden className="absolute -right-10 -bottom-16 h-48 w-48 rounded-full bg-white/20 blur-2xl" />
          <div className="absolute inset-0 flex flex-col justify-end p-5 text-white">
            <span className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-white/20 ring-1 ring-white/35 backdrop-blur">
              <KindIcon x={x} size={18} />
            </span>
            <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-white/80 uppercase">{x.organizer}</p>
            <p className="mt-1 text-lg leading-tight font-semibold">{x.title}</p>
          </div>
        </div>
      )}
      {!x.image && (
        <span className="absolute top-3 left-3 flex flex-col items-center rounded-lg bg-white/95 px-2.5 py-1 text-center shadow-card ring-1 ring-line">
          <span className="text-[0.62rem] font-semibold tracking-wider text-brand-700 uppercase">{month}</span>
          <span className="text-sm leading-none font-bold text-ink">{year}</span>
        </span>
      )}
    </div>
  )
}

function Card({ x, i }: { x: Participation; i: number }) {
  const external = !!x.link && !x.link.startsWith('#')
  return (
    <Reveal as="article" delay={0.05 * (i % 3)} className="group card flex flex-col p-3 transition duration-500 ease-smooth hover:-translate-y-1 hover:shadow-lift hover:ring-tint-2">
      <Cover x={x} />
      <div className="flex flex-1 flex-col px-2 pt-4 pb-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip gap-1.5">
            <KindIcon x={x} size={12} />
            {x.type}
          </span>
          <span className="text-xs font-medium text-muted">{x.date}</span>
        </div>
        <h4 className="mt-2.5 text-lg leading-snug font-semibold">{x.title}</h4>
        <p className="text-sm font-medium text-brand-700">{x.organizer}</p>
        <p className="mt-2 text-sm leading-relaxed text-body">{x.description}</p>
        {x.link && (
          <a
            href={x.link}
            target={external ? '_blank' : undefined}
            rel={external ? 'noreferrer' : undefined}
            className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium text-brand-700 transition-all hover:gap-2"
          >
            {x.link.startsWith('#project/') ? 'See the project' : 'Learn more'} <ArrowRight size={14} />
          </a>
        )}
      </div>
    </Reveal>
  )
}

export function Participations() {
  if (!participations.length) return null
  const groups = [
    { label: 'Hackathons', items: participations.filter(isHackathon) },
    { label: 'Conferences & workshops', items: participations.filter((x) => !isHackathon(x)) },
  ].filter((g) => g.items.length)

  return (
    <Section id="participations" eyebrow="Participations" title={sections.participations.title} intro={sections.participations.intro} tone="soft">
      <div className="space-y-12">
        {groups.map((g) => (
          <div key={g.label}>
            <h3 className="flex items-center gap-3 text-sm font-semibold tracking-[0.12em] text-muted uppercase">
              {g.label}
              <span className="rounded-full bg-white px-2 py-0.5 text-xs tracking-normal text-brand-700 ring-1 ring-line">{g.items.length}</span>
              <span aria-hidden className="h-px flex-1 bg-line" />
            </h3>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {g.items.map((x, i) => (
                <Card key={x.title} x={x} i={i} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
