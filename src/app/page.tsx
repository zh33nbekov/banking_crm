'use client'

import { EditRequestModal } from '@/components/EditRequestModal'
import { StatusBadge } from '@/components/StatusBadge'
import { ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { useState } from 'react'

type Application = {
	id: string
	clientId: string
	fullName: string
	accountNumber: string
	currentLimit: number
	requestedLimit: number
	status: 'new' | 'approved' | 'rejected'
}

// Mock data
const initialApplications: Application[] = [
	{
		id: '1',
		clientId: 'CL-2024-001',
		fullName: 'Sarah Johnson',
		accountNumber: '40817 **** 1234',
		currentLimit: 50000,
		requestedLimit: 150000,
		status: 'new',
	},
	{
		id: '2',
		clientId: 'CL-2024-002',
		fullName: 'Michael Chen',
		accountNumber: '40817 **** 5678',
		currentLimit: 100000,
		requestedLimit: 250000,
		status: 'approved',
	},
	{
		id: '3',
		clientId: 'CL-2024-003',
		fullName: 'Emily Rodriguez',
		accountNumber: '40817 **** 9012',
		currentLimit: 75000,
		requestedLimit: 200000,
		status: 'new',
	},
	{
		id: '4',
		clientId: 'CL-2024-004',
		fullName: 'David Thompson',
		accountNumber: '40817 **** 3456',
		currentLimit: 30000,
		requestedLimit: 80000,
		status: 'rejected',
	},
	{
		id: '5',
		clientId: 'CL-2024-005',
		fullName: 'Lisa Anderson',
		accountNumber: '40817 **** 7890',
		currentLimit: 120000,
		requestedLimit: 300000,
		status: 'approved',
	},
	{
		id: '6',
		clientId: 'CL-2024-006',
		fullName: 'James Wilson',
		accountNumber: '40817 **** 2345',
		currentLimit: 60000,
		requestedLimit: 180000,
		status: 'new',
	},
	{
		id: '7',
		clientId: 'CL-2024-007',
		fullName: 'Maria Garcia',
		accountNumber: '40817 **** 6789',
		currentLimit: 45000,
		requestedLimit: 120000,
		status: 'new',
	},
	{
		id: '8',
		clientId: 'CL-2024-008',
		fullName: 'Robert Brown',
		accountNumber: '40817 **** 0123',
		currentLimit: 90000,
		requestedLimit: 220000,
		status: 'approved',
	},
	{
		id: '9',
		clientId: 'CL-2024-009',
		fullName: 'Jennifer Lee',
		accountNumber: '40817 **** 4567',
		currentLimit: 40000,
		requestedLimit: 95000,
		status: 'rejected',
	},
	{
		id: '10',
		clientId: 'CL-2024-010',
		fullName: 'William Martinez',
		accountNumber: '40817 **** 8901',
		currentLimit: 110000,
		requestedLimit: 280000,
		status: 'new',
	},
]

type StatusFilter = 'all' | 'new' | 'approved' | 'rejected'

const App = () => {
	const [applications, setApplications] =
		useState<Application[]>(initialApplications)
	const [searchQuery, setSearchQuery] = useState('')
	const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
	const [selectedApplication, setSelectedApplication] =
		useState<Application | null>(null)
	const [currentPage, setCurrentPage] = useState(1)
	const itemsPerPage = 8

	// Filter applications
	const filteredApplications = applications.filter((app) => {
		const matchesSearch = app.fullName
			.toLowerCase()
			.includes(searchQuery.toLowerCase())
		const matchesStatus =
			statusFilter === 'all' || app.status === statusFilter
		return matchesSearch && matchesStatus
	})

	// Pagination
	const totalPages = Math.ceil(filteredApplications.length / itemsPerPage)
	const startIndex = (currentPage - 1) * itemsPerPage
	const paginatedApplications = filteredApplications.slice(
		startIndex,
		startIndex + itemsPerPage
	)

	// Handle save from modal
	const handleSaveApplication = (
		id: string,
		newLimit: number,
		reason: string
	) => {
		setApplications((apps) =>
			apps.map((app) =>
				app.id === id ? { ...app, requestedLimit: newLimit } : app
			)
		)
	}

	// Status filter counts
	const statusCounts = {
		all: applications.length,
		new: applications.filter((app) => app.status === 'new').length,
		approved: applications.filter((app) => app.status === 'approved').length,
		rejected: applications.filter((app) => app.status === 'rejected').length,
	}

	return (
		<div className='min-h-screen bg-[#F5F6FA]'>
			<div className='max-w-[1440px] mx-auto px-8 py-6'>
				{/* Header */}
				<div className='mb-6'>
					<h1 className='text-2xl font-semibold text-gray-900 mb-6'>
						Credit Limit Requests
					</h1>

					<div className='flex items-center gap-4'>
						{/* Search */}
						<div className='flex-1 max-w-md relative'>
							<Search className='absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400' />
							<input
								type='text'
								placeholder='Search by Full Name'
								value={searchQuery}
								onChange={(e) => {
									setSearchQuery(e.target.value)
									setCurrentPage(1)
								}}
								className='w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2F6BFF] focus:border-transparent outline-none transition-all'
							/>
						</div>

						{/* Status Filter Tabs */}
						<div className='flex gap-1 bg-white p-1 rounded-lg border border-gray-200'>
							{(
								['all', 'new', 'approved', 'rejected'] as StatusFilter[]
							).map((status) => (
								<button
									key={status}
									onClick={() => {
										setStatusFilter(status)
										setCurrentPage(1)
									}}
									className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
										statusFilter === status
											? 'bg-[#2F6BFF] text-white'
											: 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
									}`}
								>
									{status.charAt(0).toUpperCase() + status.slice(1)}{' '}
									<span
										className={`ml-1 ${
											statusFilter === status
												? 'text-white/80'
												: 'text-gray-400'
										}`}
									>
										({statusCounts[status]})
									</span>
								</button>
							))}
						</div>
					</div>
				</div>

				{/* Table Card */}
				<div className='bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden'>
					{/* Table */}
					<div className='overflow-x-auto'>
						<table className='w-full'>
							<thead className='bg-gray-50 sticky top-0'>
								<tr>
									<th className='px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>
										Client ID
									</th>
									<th className='px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>
										Full Name
									</th>
									<th className='px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>
										Current Limit
									</th>
									<th className='px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>
										Requested Limit
									</th>
									<th className='px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>
										Status
									</th>
								</tr>
							</thead>
							<tbody className='divide-y divide-gray-100'>
								{paginatedApplications.map((application) => (
									<tr
										key={application.id}
										onClick={() =>
											setSelectedApplication(application)
										}
										className='hover:bg-gray-50 cursor-pointer transition-colors'
									>
										<td className='px-6 py-4 text-sm text-gray-600'>
											{application.clientId}
										</td>
										<td className='px-6 py-4 text-sm text-gray-900 font-medium'>
											{application.fullName}
										</td>
										<td className='px-6 py-4 text-sm text-gray-900'>
											${application.currentLimit.toLocaleString()}
										</td>
										<td className='px-6 py-4 text-sm text-gray-900'>
											${application.requestedLimit.toLocaleString()}
										</td>
										<td className='px-6 py-4'>
											<StatusBadge status={application.status} />
										</td>
									</tr>
								))}
							</tbody>
						</table>

						{paginatedApplications.length === 0 && (
							<div className='text-center py-12'>
								<p className='text-gray-500'>No applications found</p>
							</div>
						)}
					</div>

					{/* Pagination */}
					{totalPages > 1 && (
						<div className='flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-gray-50'>
							<div className='text-sm text-gray-600'>
								Showing {startIndex + 1} to{' '}
								{Math.min(
									startIndex + itemsPerPage,
									filteredApplications.length
								)}{' '}
								of {filteredApplications.length} results
							</div>
							<div className='flex items-center gap-2'>
								<button
									onClick={() =>
										setCurrentPage((p) => Math.max(1, p - 1))
									}
									disabled={currentPage === 1}
									className='p-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
								>
									<ChevronLeft className='w-5 h-5 text-gray-600' />
								</button>
								<div className='flex items-center gap-1'>
									{Array.from(
										{ length: totalPages },
										(_, i) => i + 1
									).map((page) => (
										<button
											key={page}
											onClick={() => setCurrentPage(page)}
											className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
												currentPage === page
													? 'bg-[#2F6BFF] text-white'
													: 'text-gray-700 hover:bg-gray-100'
											}`}
										>
											{page}
										</button>
									))}
								</div>
								<button
									onClick={() =>
										setCurrentPage((p) => Math.min(totalPages, p + 1))
									}
									disabled={currentPage === totalPages}
									className='p-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
								>
									<ChevronRight className='w-5 h-5 text-gray-600' />
								</button>
							</div>
						</div>
					)}
				</div>
			</div>

			{/* Edit Modal */}
			{selectedApplication && (
				<EditRequestModal
					application={selectedApplication}
					onClose={() => setSelectedApplication(null)}
					onSave={handleSaveApplication}
				/>
			)}
		</div>
	)
}

export default App
