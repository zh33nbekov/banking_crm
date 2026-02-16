'use client'

import { EditRequestModal } from '@/components/edit-request-modal/EditRequestModal'
import { Pagination } from '@/components/Pagination'
import { RequestsHeader } from '@/components/RequestsHeader'
import { RequestsTable } from '@/components/RequestsTable'
import { useCreditLimitRequests } from '@/hooks/useCreditLimitRequests'
import { Application } from '@/types/credit-limit'
import { useState } from 'react'

const App = () => {
	const {
		loading,
		error,
		applications,
		totalPages,
		currentPage,
		setCurrentPage,
		searchQuery,
		setSearchQuery,
		statusFilter,
		setStatusFilter,
		saveApplication,
		filteredTotal,
	} = useCreditLimitRequests()

	const [selectedApplication, setSelectedApplication] =
		useState<Application | null>(null)

	if (loading) return <div className='p-10'>Загрузка...</div>
	if (error) return <div className='p-10 text-red-500'>{error}</div>
	const itemsPerPage = 8
	const startIndex = (currentPage - 1) * itemsPerPage

	return (
		<div className='p-8'>
			<RequestsHeader
				searchQuery={searchQuery}
				onSearchChange={setSearchQuery}
				statusFilter={statusFilter}
				onStatusChange={setStatusFilter}
				statusCounts={{ all: 10, new: 5, approved: 3, rejected: 2 }}
			/>

			<div className='bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden'>
				<RequestsTable
					applications={applications}
					onRowClick={setSelectedApplication}
				/>
				<Pagination
					currentPage={currentPage}
					totalPages={totalPages}
					startIndex={startIndex}
					itemsPerPage={itemsPerPage}
					totalItems={filteredTotal}
					onPageChange={setCurrentPage}
				/>
			</div>

			{selectedApplication && (
				<EditRequestModal
					application={selectedApplication}
					onClose={() => setSelectedApplication(null)}
					onSave={saveApplication}
				/>
			)}
		</div>
	)
}

export default App
