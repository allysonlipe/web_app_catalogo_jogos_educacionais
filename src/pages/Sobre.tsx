function Sobre() {
  return (
    <section id="sobre" className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-4xl border border-emerald-900/10 bg-white shadow-xl shadow-slate-900/5">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:p-12 p-8">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-emerald-700">
                Sobre o Projeto
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                GAMEFICA - RN
              </h2>
            </div>

            <p className="text-base leading-8 text-slate-600 sm:text-lg">
              Bem-vindo ao <strong>GAMEFICA - RN</strong>, um catálogo digital criado para apoiar professores do Rio Grande do Norte na seleção de jogos digitais educacionais. O objetivo é tornar o
              planejamento de aula mais prático, dinâmico e alinhado às necessidades da sala de aula.
            </p>

            <p className="text-base leading-8 text-slate-600 sm:text-lg">
Facilite a escolha de jogos digitais organizados por componente, habilidades, conceitos e faixa etária, tornando a aprendizagem mais envolvente.
            </p>

            <div className="rounded-3xl border border-emerald-900/10 bg-emerald-50 p-6">
              <h3 className="text-lg font-bold text-slate-900">O que oferecemos</h3>

              <ul className="mt-4 space-y-4 text-sm leading-7 text-slate-700 sm:text-base">
                <li>
                  <strong>Catálogo Completo:</strong> navegação por uma ampla variedade de jogos educacionais para
                  complementar o currículo escolar.
                </li>
                <li>
                  <strong>Recursos Diversos:</strong> jogos que contemplam diferentes disciplinas e competências,
                  incluindo matemática, ciências, linguagem e habilidades socioemocionais.
                </li>
                <li>
                  <strong>Facilidade de Uso:</strong> interface intuitiva para encontrar e implementar rapidamente os
                  jogos nas aulas, com suporte para cada recurso.
                </li>
              </ul>
            </div>
          </div>

          <aside className="rounded-4xl bg-linear-to-br from-emerald-700 to-emerald-500 p-8 text-white lg:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.3em]  text-amber-400/90">Missão</p>
            <h3 className="mt-4 text-2xl font-bold sm:text-3xl">
              Apoiar docentes na curadoria de jogos educacionais digitais.
            </h3>

            <p className="mt-4 text-sm leading-7 text-emerald-50/90 sm:text-base">
              O <strong>gamificaRN</strong> vai além de um simples catálogo: é uma ferramenta para enriquecer a
              experiência educacional dos estudantes e apoiar professores na construção de um ambiente de
              aprendizagem inovador, interativo e mais eficaz.
            </p>

            <div className="mt-8 rounded-[1.4rem] border border-white/15 bg-black/10 p-5 backdrop-blur-sm">
              <p className="text-sm font-medium text-amber-400">Objetivo principal</p>
              <p className="mt-2 text-sm leading-7 text-emerald-100 sm:text-base">
                Organizar recursos de forma clara para ajudar na escolha de jogos alinhados às habilidades e aos
                conteúdos previstos na BNCC.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default Sobre