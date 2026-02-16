'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'

type PaginationProps = {
	currentPage: number
	totalPages: number
	startIndex: number
	itemsPerPage: number
	totalItems: number
	onPageChange: (page: number) => void
}

export const Pagination = ({
	currentPage,
	totalPages,
	startIndex,
	itemsPerPage,
	totalItems,
	onPageChange,
}: PaginationProps) => {
	if (totalPages <= 1) return null

	const from = startIndex + 1
	const to = Math.min(startIndex + itemsPerPage, totalItems)

	return (
		<div className='flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-gray-50'>
			<div className='text-sm text-gray-600'>
				Показано {from}–{to} из {totalItems} результатов
			</div>

			<div className='flex items-center gap-2'>
				<button
					onClick={() => onPageChange(Math.max(1, currentPage - 1))}
					disabled={currentPage === 1}
					className='p-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
				>
					<ChevronLeft className='w-5 h-5 text-gray-600' />
				</button>

				<div className='flex items-center gap-1'>
					{Array.from({ length: totalPages }, (_, i) => i + 1).map(
						(page) => (
							<button
								key={page}
								onClick={() => onPageChange(page)}
								className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
									currentPage === page
										? 'bg-[#2F6BFF] text-white'
										: 'text-gray-700 hover:bg-gray-100'
								}`}
							>
								{page}
							</button>
						)
					)}
				</div>

				<button
					onClick={() =>
						onPageChange(Math.min(totalPages, currentPage + 1))
					}
					disabled={currentPage === totalPages}
					className='p-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
				>
					<ChevronRight className='w-5 h-5 text-gray-600' />
				</button>
			</div>
		</div>
	)
}
