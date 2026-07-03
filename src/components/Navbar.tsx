import { useState } from 'react'
import { Link } from 'react-router-dom'
import minhaLogo from '../assets/IFRN.png';

const navLinks = [
    { label: 'Início', href: '/' },
    { label: 'Jogos', href: '/jogos' },
    { label: 'Sobre', href: '/sobre' },
]

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <header className="sticky top-0 z-50 border-b border-emerald-900/10 bg-slate-50/85 backdrop-blur-xl">
            <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
                <Link to="/" className="flex items-center gap-3 rounded-2xl transition hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600">
                    <img src={minhaLogo} alt="IFRN Logo" className="h-12 w-auto" />
                    <div className="leading-tight">
                        <p className="text-sm font-semibold uppercase tracking-[0.15em] text-emerald-800">Gamefica - RN</p>
                        <p className="text-sm text-slate-600">Catálogo de Jogos Educacionais</p>
                    </div>
                </Link>

                <nav className="hidden items-center gap-1 lg:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.label}
                            to={link.href}
                            className="rounded-full px-4 py-2 text-md font-medium text-slate-700 transition hover:bg-emerald-50/10 hover:text-emerald-800"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <button
                    type="button"
                    className="inline-flex items-center justify-center rounded-full border border-slate-200 p-3 text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 md:hidden"
                    aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((current) => !current)}
                >
                    <span className="flex flex-col gap-1.5">
                        <span className={`h-0.5 w-5 rounded-full bg-current transition ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
                        <span className={`h-0.5 w-5 rounded-full bg-current transition ${menuOpen ? 'opacity-0' : ''}`} />
                        <span className={`h-0.5 w-5 rounded-full bg-current transition ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
                    </span>
                </button>
            </div>

            {menuOpen ? (
                <div className="border-t border-emerald-900/10 bg-white px-4 py-4 shadow-lg shadow-slate-900/5 md:hidden sm:px-6">
                    <div className="mx-auto flex max-w-7xl flex-col gap-3">
                        <label className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500">
                            <span aria-hidden="true">⌕</span>
                            <input
                                type="search"
                                placeholder="Pesquisar jogos"
                                className="w-full bg-transparent outline-none placeholder:text-slate-400"
                            />
                        </label>

                        <nav className="flex flex-col gap-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    to={link.href}
                                    className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-800"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>

                        <Link
                            to="/#jogos"
                            className="inline-flex items-center justify-center rounded-2xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-700/25 transition hover:bg-emerald-800"
                        >
                            Explorar jogos
                        </Link>
                    </div>
                </div>
            ) : null}
        </header>
    )
}

export default Navbar
