import { useEffect, useMemo, useRef, useState } from 'react'

type TooltipProps = {
	code: string
	children: React.ReactNode
}

type CacheEntry = {
	text: string
	ready: boolean
}

const cache = new Map<string, CacheEntry>()

const disciplineMap: Array<{ test: (code: string) => boolean; slug: string }> = [
	{ test: (code) => /LP/.test(code), slug: 'lingua_portuguesa' },
	{ test: (code) => /MA/.test(code), slug: 'matematica' },
	{ test: (code) => /LI/.test(code), slug: 'lingua_inglesa' },
	{ test: (code) => /CI/.test(code), slug: 'ciencias' },
	{ test: (code) => /GE/.test(code), slug: 'geografia' },
	{ test: (code) => /HI/.test(code), slug: 'historia' },
	{ test: (code) => /AR/.test(code), slug: 'arte' },
	{ test: (code) => /ER/.test(code), slug: 'ensino_religioso' },
	{ test: (code) => /CC|CO|COMP/.test(code), slug: 'computacao' },
]

function extractText(value: unknown, code: string): string | null {
	if (typeof value === 'string') {
		const match = value.match(/\((EF\d+[A-Z]+\d+)\)\s*(.*)/s)
		if (match && match[1] === code) {
			return match[2].replace(/\s+/g, ' ').trim()
		}

		if (value.includes(code)) {
			return value.replace(/\s+/g, ' ').trim()
		}

		return null
	}

	if (Array.isArray(value)) {
		for (const item of value) {
			const found = extractText(item, code)
			if (found) {
				return found
			}
		}
		return null
	}

	if (value && typeof value === 'object') {
		for (const item of Object.values(value)) {
			const found = extractText(item, code)
			if (found) {
				return found
			}
		}
	}

	return null
}

function getDisciplineSlug(code: string) {
	return disciplineMap.find((entry) => entry.test(code))?.slug ?? 'matematica'
}

export default function Tooltip({ code, children }: TooltipProps) {
	const [visible, setVisible] = useState(false)
	const [loading, setLoading] = useState(false)
	const [text, setText] = useState<string>('')
	const timerRef = useRef<number | null>(null)

	const label = useMemo(() => code.replace(/[()]/g, ''), [code])

	useEffect(() => {
		return () => {
			if (timerRef.current) {
				window.clearTimeout(timerRef.current)
			}
		}
	}, [])

	const loadTooltip = async () => {
		const cached = cache.get(code)
		if (cached?.ready) {
			setText(cached.text)
			return
		}

		if (loading) return

		setLoading(true)

		try {
			const slug = getDisciplineSlug(code)
			const response = await fetch(`https://cientificar1992.pythonanywhere.com/bncc_fundamental/disciplina/${slug}/`)

			if (!response.ok) {
				throw new Error('Falha ao consultar BNCC')
			}

			const data = await response.json()
			const found = extractText(data, code) ?? 'Descrição não encontrada para esta habilidade.'

			cache.set(code, { text: found, ready: true })
			setText(found)
		} catch {
			const fallback = 'Não foi possível carregar a descrição desta habilidade no momento.'
			cache.set(code, { text: fallback, ready: true })
			setText(fallback)
		} finally {
			setLoading(false)
		}
	}

	const handleOpen = () => {
		if (timerRef.current) {
			window.clearTimeout(timerRef.current)
		}

		timerRef.current = window.setTimeout(() => {
			void loadTooltip()
			setVisible(true)
		}, 120)
	}

	const handleClose = () => {
		if (timerRef.current) {
			window.clearTimeout(timerRef.current)
		}
		setVisible(false)
	}

	return (
		<span
			className="relative inline-flex"
			onMouseEnter={handleOpen}
			onMouseLeave={handleClose}
			onFocus={handleOpen}
			onBlur={handleClose}
			tabIndex={0}
			aria-label={`Habilidade BNCC ${label}`}
		>
			{children}

			{visible ? (
				<span
					role="tooltip"
					className="pointer-events-none absolute bottom-[calc(100%+0.75rem)] left-1/2 z-50 w-80 max-w-[calc(100vw-1.5rem)] -translate-x-1/2 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-2xl"
				>
					<span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-700">
						{label}
					</span>

					<span className="mt-2 block wrap-break-word text-sm leading-6 text-slate-700">
						{loading ? 'Carregando habilidade BNCC...' : text}
					</span>
				</span>
			) : null}
		</span>
	)
}
