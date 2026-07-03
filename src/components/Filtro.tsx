import { useEffect, useMemo, useRef, useState } from 'react'

type FiltroProps = {
	options: Array<{ label: string; value: string }>
	selected: string[]
	onChange: (values: string[]) => void
	label?: string
}

export default function Filtro({ options, selected, onChange, label = 'Competências' }: FiltroProps) {
	const [open, setOpen] = useState(false)
	const containerRef = useRef<HTMLDivElement | null>(null)

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
				setOpen(false)
			}
		}

		document.addEventListener('mousedown', handleClickOutside)
		return () => document.removeEventListener('mousedown', handleClickOutside)
	}, [])

	const selectedLabel = useMemo(() => {
		if (selected.length === 0) return 'Todos os componentes'
		if (selected.length === 1) return selected[0]
		return `${selected.length} componentes selecionados`
	}, [options, selected])

	const toggleOption = (optionValue: string) => {
		if (selected.includes(optionValue)) {
			onChange(selected.filter((item) => item !== optionValue))
			return
		}

		onChange([...selected, optionValue])
	}

	const clearAll = () => onChange([])

	return (
		<div ref={containerRef} className="relative w-full max-w-xl">
			<button
				type="button"
				onClick={() => setOpen((value) => !value)}
				className="flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left shadow-sm transition hover:border-emerald-300 hover:shadow-md"
			>
				<div>
					<p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">{label}</p>
					<p className="mt-1 text-sm text-slate-600">{selectedLabel}</p>
				</div>

				<span className={`text-slate-500 transition ${open ? 'rotate-180' : ''}`}>⌄</span>
			</button>

			{open ? (
				<div className="absolute left-0 right-0 top-[calc(100%+0.75rem)] z-40 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl">
					<div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
						<p className="text-sm font-semibold text-slate-900">Selecione um ou mais componentes</p>
						<button
							type="button"
							onClick={clearAll}
							className="text-sm font-medium text-emerald-700 transition hover:text-emerald-800"
						>
							Limpar
						</button>
					</div>

					<div className="mt-4 max-h-72 overflow-auto pr-1">
						<div className="grid gap-2 sm:grid-cols-2">
							{options.map((option) => {
								const checked = selected.includes(option.value)

								return (
									<label
										key={option.value}
										className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 px-3 py-2 transition hover:border-emerald-300 hover:bg-emerald-50"
									>
										<input
											type="checkbox"
											checked={checked}
											onChange={() => toggleOption(option.value)}
											className="h-4 w-4 cursor-pointer accent-emerald-700"
										/>
										<span className="text-sm text-slate-700">{option.label}</span>
									</label>
								)
							})}
						</div>
					</div>
				</div>
			) : null}
		</div>
	)
}
