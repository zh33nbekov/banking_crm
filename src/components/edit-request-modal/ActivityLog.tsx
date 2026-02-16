'use client'

import { Clock } from 'lucide-react'

export type ActivityLogEntry = {
	timestamp: string
	description: string
}

type ActivityLogProps = {
	items: ActivityLogEntry[]
}

export const ActivityLog = ({ items }: ActivityLogProps) => {
	return (
		<div className='border-t border-gray-200 pt-6'>
			<h3 className='text-sm font-semibold text-gray-700 mb-4'>
				Журнал активности сеанса
			</h3>

			<div className='space-y-3 max-h-48 overflow-y-auto'>
				{items.map((entry, index) => (
					<div
						key={`${entry.timestamp}-${index}`}
						className='flex gap-3 pb-3 border-b border-gray-100 last:border-0'
					>
						<div className='shrink-0 mt-0.5'>
							<Clock className='w-4 h-4 text-gray-400' />
						</div>

						<div className='flex-1 min-w-0'>
							<p className='text-sm text-gray-900'>
								{entry.description}
							</p>
							<p className='text-xs text-gray-500 mt-0.5'>
								{entry.timestamp}
							</p>
						</div>
					</div>
				))}
			</div>
		</div>
	)
}
