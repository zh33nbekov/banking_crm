'use client'

import type { SessionLogEntry } from '@/types/credit-limit'
import { Clock } from 'lucide-react'

type Props = {
	items: SessionLogEntry[]
	title?: string
}

const formatDateTime = (iso: string) => {
	const d = new Date(iso)
	return d.toLocaleString('ru-RU', {
		year: 'numeric',
		month: '2-digit',
		day: '2-digit',
		hour: '2-digit',
		minute: '2-digit',
	})
}

export const SessionLog = ({
	items,
	title = 'Журнал активности сеанса',
}: Props) => {
	if (items.length === 0) {
		return (
			<div className='border-t border-gray-200 pt-6'>
				<h3 className='text-sm font-semibold text-gray-700 mb-3'>
					{title}
				</h3>
				<p className='text-sm text-gray-500'>
					Пока нет действий в текущей сессии.
				</p>
			</div>
		)
	}

	return (
		<div className='border-t border-gray-200 pt-6'>
			<h3 className='text-sm font-semibold text-gray-700 mb-4'>{title}</h3>

			<div className='space-y-3 max-h-56 overflow-y-auto'>
				{items.map((entry) => (
					<div
						key={entry.id}
						className='flex gap-3 pb-3 border-b border-gray-100 last:border-0'
					>
						<div className='shrink-0 mt-0.5'>
							<Clock className='w-4 h-4 text-gray-400' />
						</div>

						<div className='flex-1 min-w-0'>
							<p className='text-sm text-gray-900'>{entry.message}</p>
							<p className='text-xs text-gray-500 mt-0.5'>
								{formatDateTime(entry.createdAt)}
							</p>
						</div>
					</div>
				))}
			</div>
		</div>
	)
}
