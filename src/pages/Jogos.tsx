import GameCard from '../components/GameCard'
import Filtro from '../components/Filtro'
import jogos from '../data/banco_jogos.json'
import { useMemo, useState } from 'react'

function Jogos() {
    const [selectedComponentes, setSelectedComponentes] = useState<string[]>([])

    const getComponentes = (componente: string | string[]) =>
        Array.isArray(componente) ? componente : [componente]

    const componentes = useMemo(() => {
        const all = jogos.flatMap((jogo) =>
            getComponentes(jogo.componente).map((label) => ({
                label: label.trim(),
                value: label.trim(),
            }))
        )

        const unique = Array.from(
            new Map(all.map((item) => [item.value, item])).values()
        )

        return unique.sort((a, b) => a.label.localeCompare(b.label, 'pt-BR'))
    }, [])

    const filteredJogos = useMemo(() => {
        if (selectedComponentes.length === 0) return jogos

        return jogos.filter((jogo) => {
            const componentesDoJogo = getComponentes(jogo.componente).map((c) =>
                c.trim()
            )

            return componentesDoJogo.some((componente) =>
                selectedComponentes.includes(componente)
            )
        })
    }, [selectedComponentes])

    const totalJogos = filteredJogos.length

    return (
        <main id="inicio" className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <section className="space-y-6">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 sm:text-5xl">Catálogo de Jogos</h1>
                    <p className="mt-2 text-lg text-slate-600">
                        Explore todos os jogos educacionais disponíveis
                    </p>
                    <p className="mt-2 text-sm font-medium text-emerald-700">
                        {totalJogos} jogos encontrados
                    </p>
                </div>

                <Filtro
                    options={componentes}
                    selected={selectedComponentes}
                    onChange={setSelectedComponentes}
                    label="Filtrar por componente"
                />

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredJogos.map((jogo, index) => (
                        <GameCard
                            key={`${jogo.nome}-${jogo.link}-${index}`}
                            title={jogo.nome}
                            component={jogo.componente}
                            skills={jogo.habilidades}
                            concepts={jogo.conceito_explorado}
                            link={jogo.link}
                        />
                    ))}
                </div>
            </section>
        </main>
    )
}

export default Jogos