import Tooltip from './Tooltip'

type GameCardProps = {
  title: string
  component: string | string[]
  skills: string[]
  concepts?: string[]
  link?: string
  image?: string
}

export default function GameCard({ title, component, skills, concepts = [], link, image }: GameCardProps) {
  const componentLabel = Array.isArray(component) ? component.join(' / ') : component

  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg max-h-120 overflow-visible">
      <div className="relative aspect-square w-full overflow-hidden rounded-t-2xl bg-linear-to-br from-emerald-600 to-emerald-500">
        {image ? (
          <img src={image} alt={title} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center px-4 text-center text-sm font-semibold text-white">
        {Array.isArray(component) ? component.join(' / ') : component}
          </div>
        )}

        <div className="absolute inset-0 bg-slate-950/0 transition duration-300 group-hover:bg-emerald-950/60" />

        <div className="absolute inset-0 flex translate-y-4 items-end p-4 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <div className="w-full rounded-2xl border border-white/20 bg-white/95 p-4 shadow-xl backdrop-blur-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
              Conceitos explorados
            </p>

            <ul className="mt-3 space-y-2">
              {concepts.length > 0 ? (
                concepts.map((concept) => (
                  <li key={concept} className="rounded-lg bg-emerald-200 px-3 py-2 text-sm text-slate-700">
                    {concept}
                  </li>
                ))
              ) : (
                <li className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-slate-500">
                  Sem conceitos cadastrados
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <h3 className="line-clamp-2 font-bold text-slate-900">{title}</h3>

        <p className="text-sm font-semibold text-emerald-700">{componentLabel}</p>

        <div className="flex flex-wrap gap-1">
          {skills.map((skill) => (
            <Tooltip key={skill} code={skill}>
              <button
                type="button"
                  className="inline-block cursor-help rounded bg-slate-100 px-2 py-1 text-xs text-slate-600 transition hover:bg-emerald-100 hover:text-emerald-800"
              >
                {skill}
              </button>
            </Tooltip>
          ))}
        </div>

        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="mt-auto inline-flex w-full items-center justify-center rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800"
          >
            Acessar jogo
          </a>
        ) : null}
      </div>
    </article>
  )
}
