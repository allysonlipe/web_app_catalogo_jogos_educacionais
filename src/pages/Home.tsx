import Jogos from '../data/banco_jogos.json'

const totalJogos = Jogos.length

const componenteSet = new Set<string>()
const habilidadeSet = new Set<string>()

Jogos.forEach((j: any) => {
    const comps = Array.isArray(j.componente)
        ? j.componente
        : typeof j.componente === 'string'
        ? j.componente.split(/[;,|\/]+/).map((s: string) => s.trim())
        : []
    comps.forEach((c: string) => c && componenteSet.add(c))

    const habs = Array.isArray(j.habilidades)
        ? j.habilidades
        : typeof j.habilidades === 'string'
        ? j.habilidades.split(/[;,|\/]+/).map((s: string) => s.trim())
        : []
    habs.forEach((h: string) => h && habilidadeSet.add(h))
})

const totalComponentes = componenteSet.size
const totalHabilidades = habilidadeSet.size

const catalogStats = [
    { value: totalJogos, label: 'jogos cadastrados' },
    { value: totalComponentes, label: 'componentes curriculares' },
    { value: totalHabilidades, label: 'habilidades BNCC contempladas' },
]

function Home() {
    return (
        <main id="inicio" className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <section className="overflow-hidden rounded-4xl border border-emerald-900/10 bg-white shadow-xl shadow-slate-900/5">
                <div className="grid gap-8 p-8 lg:grid-cols-[1.15fr_0.85fr] lg:p-12">
                    <div className="space-y-6">

                        <div className="space-y-4">
                            <h1 className="max-w-3xl text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                                GAMEFICA - RN
                            </h1>

                            <p className="max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
                                Encontre jogos digitais alinhados à BNCC para apoiar o planejamento de aulas no Ensino Fundamental &#45; Anos Finais.
                            </p>
                        </div>


                        <div className="grid gap-4 sm:grid-cols-3" id="jogos">
                            {catalogStats.map((item) => (
                                <article
                                    key={item.label}
                                    className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm"
                                >
                                    <p className="text-3xl font-black tracking-tight text-emerald-700">{item.value}</p>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.label}</p>
                                </article>
                            ))}
                        </div>

                        <div id="sobre" className="rounded-3xl border border-emerald-900/10 bg-emerald-50 p-6 text-slate-700">
                            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-emerald-800">Gamefica - RN</p>
                            <p className="mt-3 text-base leading-8 sm:text-lg">
                                Este catálogo foi desenvolvido para auxiliar professores na seleção de jogos educacionais digitais,
                                organizando os recursos conforme componente curricular, conceitos explorados, habilidades e competências previstas na BNCC.
                            </p>
                        </div>
                    </div>

                    <aside className="rounded-[1.75rem] bg-linear-to-br from-emerald-700 to-emerald-500 p-8 text-white lg:p-10 min-w-130">
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400/90">Propósito</p>
                        <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
                            Navegação clara para apoiar o planejamento pedagógico.
                        </h2>
                        <p className="mt-4 text-sm leading-7 text-emerald-50/90 sm:text-base">
                            Explore, filtre e encontre rapidamente recursos alinhados aos objetivos de aprendizagem do Ensino Fundamental.
                        </p>

                        <div className="mt-8 space-y-3 rounded-[1.4rem] border border-white/15 bg-black/10 p-5 backdrop-blur-sm">
                            <p className="text-sm font-medium text-amber-400/90">Destaques da ferramenta</p>
                            <ul className="space-y-2 text- leading-7 text-emerald-100 sm:text-base">
                                <li>•Descubra recursos digitais para potencializar o ensino</li>
                                <li>•Localize jogos por habilidades, competências e conteúdos</li>
                                <li>•Transforme a inserção de jogos educacionais ao planejamento em uma experiência simples e rápida.</li>
                            </ul>
                        </div>
                    </aside>
                </div>
            </section>
        </main>
    )
}

export default Home