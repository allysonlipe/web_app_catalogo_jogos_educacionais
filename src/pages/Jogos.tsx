import GameCard from '../components/GameCard'
import jogos from '../data/banco_jogos.json'

function Jogos() {
    const totalJogos = jogos.length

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

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {jogos.map((jogo) => (
                        <GameCard
                            key={jogo.nome}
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