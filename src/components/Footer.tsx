import minhaLogo from '../assets/IFRN.png';

function InstagramIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
            <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
            <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="2" />
            <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
        </svg>
    )
}

function YoutubeIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
            <path
                d="M21.6 7.3a3.1 3.1 0 0 0-2.2-2.2C17.5 4.6 12 4.6 12 4.6s-5.5 0-7.4.5a3.1 3.1 0 0 0-2.2 2.2A32.7 32.7 0 0 0 2 12a32.7 32.7 0 0 0 .4 4.7 3.1 3.1 0 0 0 2.2 2.2c1.9.5 7.4.5 7.4.5s5.5 0 7.4-.5a3.1 3.1 0 0 0 2.2-2.2A32.7 32.7 0 0 0 22 12a32.7 32.7 0 0 0-.4-4.7Z"
                stroke="currentColor"
                strokeWidth="2"
            />
            <path d="M10 9.5 15 12l-5 2.5v-5Z" fill="currentColor" />
        </svg>
    )
}

const quickLinks = [
    { label: 'Jogos', href: '/jogos' },
    { label: 'Sobre', href: '/sobre' },
]

const socialLinks = [
    {
        label: 'Instagram',
        href: 'https://www.instagram.com/ifrnoficial/',
        icon: InstagramIcon,
    },
    {
        label: 'YouTube',
        href: 'https://www.youtube.com/ifrnoficial',
        icon: YoutubeIcon,
    },
]

function Footer() {
    return (
        <footer className="relative overflow-hidden border-t border-emerald-900/10 bg-slate-950 text-white">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.18),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(34,197,94,0.12),transparent_30%)]" />

            <div className="relative mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr_0.8fr]">
                    <div className="space-y-5">
                        <a href="#inicio" className="inline-flex items-center gap-3 rounded-2xl transition hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400">
                            <img src={minhaLogo} alt="IFRN Logo" className="h-12 w-auto" />

                            <div>
                                <p className="text-sm font-semibold uppercase tracking-[0.15em] text-emerald-300">Gamefica - RN</p>
                                <p className="text-sm text-slate-300">Catálogo de Jogos Educacionais</p>
                            </div>
                        </a>

                        <p className="max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                            Uma experiência visual mais atual, organizada e acessível para explorar jogos educacionais com rapidez e clareza.
                        </p>

                        <div className="flex flex-wrap gap-3">
                            <a
                                href="#jogos"
                                className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-100"
                            >
                                Explorar jogos
                            </a>
                            <a
                                href="#sobre"
                                className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/5"
                            >
                                Saber mais
                            </a>
                        </div>
                    </div>

                    <div>
                        <h2 className="text-sm font-semibold uppercase tracking-[0.28em] text-emerald-300">
                            Navegação
                        </h2>
                        <ul className="mt-5 space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="text-slate-300 transition hover:text-white"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-sm font-semibold uppercase tracking-[0.28em] text-emerald-300">
                            Redes oficiais
                        </h2>
                        <ul className="mt-5 space-y-3">
                            {socialLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-3 text-slate-300 transition hover:text-white"
                                    >
                                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/5 transition group-hover:bg-white/10">
                                            <link.icon />
                                        </span>
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
                    <p>© 2026 IFRN — Instituto Federal de Educação, Ciência e Tecnologia do Rio Grande do Norte.</p>
                    <p>Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
