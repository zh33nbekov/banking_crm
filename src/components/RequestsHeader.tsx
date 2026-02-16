'use client'

import type { StatusCounts, StatusFilter } from '@/types/credit-limit'
import { Search } from 'lucide-react'
import { StatusTabs } from './StatusTabs'

type RequestsHeaderProps = {
	searchQuery: string
	onSearchChange: (value: string) => void
	statusFilter: StatusFilter
	onStatusChange: (value: StatusFilter) => void
	statusCounts: StatusCounts
}

export const RequestsHeader = ({
	searchQuery,
	onSearchChange,
	statusFilter,
	onStatusChange,
	statusCounts,
}: RequestsHeaderProps) => {
	return (
		<div className='mb-6'>
			<h1 className='text-2xl font-semibold text-gray-900 mb-6'>
				Запросы на установление кредитного лимита
			</h1>

			<div className='flex items-center gap-4'>
				<div className='flex-1 max-w-md relative'>
					<Search className='absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400' />
					<input
						type='text'
						placeholder='Поиск по ФИО'
						value={searchQuery}
						onChange={(e) => onSearchChange(e.target.value)}
						className='w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2F6BFF] focus:border-transparent outline-none transition-all'
					/>
				</div>

				<StatusTabs
					value={statusFilter}
					counts={statusCounts}
					onChange={onStatusChange}
				/>
			</div>
		</div>
	)
}
