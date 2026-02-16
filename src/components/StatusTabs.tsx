'use client'

import type { StatusCounts, StatusFilter } from '@/types/credit-limit'
import { useCallback, useLayoutEffect, useRef, useState } from 'react'

type StatusTabsProps = {
	value: StatusFilter
	counts: StatusCounts
	onChange: (value: StatusFilter) => void
}

const TABS: ReadonlyArray<{ key: StatusFilter; label: string }> = [
	{ key: 'all', label: 'Все' },
	{ key: 'new', label: 'Новые' },
	{ key: 'approved', label: 'Одобренные' },
	{ key: 'rejected', label: 'Отклоненные' },
]

type Indicator = { left: number; width: number }

export const StatusTabs = ({ value, counts, onChange }: StatusTabsProps) => {
	const containerRef = useRef<HTMLDivElement | null>(null)

	const btnRefs = useRef<Record<StatusFilter, HTMLButtonElement | null>>({
		all: null,
		new: null,
		approved: null,
		rejected: null,
	})

	const [indicator, setIndicator] = useState<Indicator>({ left: 0, width: 0 })

	const measure = useCallback(() => {
		const container = containerRef.current
		const activeBtn = btnRefs.current[value]
		if (!container || !activeBtn) return

		const cRect = container.getBoundingClientRect()
		const bRect = activeBtn.getBoundingClientRect()

		setIndicator({
			left: bRect.left - cRect.left,
			width: bRect.width,
		})
	}, [value])

	useLayoutEffect(() => {
		measure()
		const onResize = () => measure()
		window.addEventListener('resize', onResize)
		return () => window.removeEventListener('resize', onResize)
	}, [measure])

	return (
		<div
			ref={containerRef}
			className='relative inline-flex items-center gap-1 bg-white p-1 rounded-lg border border-gray-200'
		>
			<div
				className='absolute top-1 bottom-1 rounded-md bg-[#2F6BFF] transition-all duration-300 ease-out'
				style={{
					left: indicator.left,
					width: indicator.width,
				}}
			/>

			{TABS.map(({ key, label }) => {
				const active = value === key

				return (
					<button
						key={key}
						ref={(el) => {
							btnRefs.current[key] = el
						}}
						onClick={() => onChange(key)}
						className={[
							'relative z-10 px-4 py-2 rounded-md text-sm font-medium transition-colors',
							active
								? 'text-white'
								: 'text-gray-600 hover:text-gray-900 hover:bg-gray-50',
						].join(' ')}
					>
						{label}{' '}
						<span
							className={
								active ? 'text-white/80 ml-1' : 'text-gray-400 ml-1'
							}
						>
							({counts[key]})
						</span>
					</button>
				)
			})}
		</div>
	)
}
