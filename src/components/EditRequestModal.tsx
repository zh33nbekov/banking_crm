import { Clock, X } from 'lucide-react'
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

type ActivityLogEntry = {
	timestamp: string
	description: string
}

type EditRequestModalProps = {
	application: Application
	onClose: () => void
	onSave: (id: string, newLimit: number, reason: string) => void
}

export const EditRequestModal = ({
	application,
	onClose,
	onSave,
}: EditRequestModalProps) => {
	const [newLimit, setNewLimit] = useState(
		application.requestedLimit.toString()
	)
	const [reason, setReason] = useState('')
	const [error, setError] = useState('')

	const activityLog: ActivityLogEntry[] = [
		{ timestamp: '2026-02-16 14:23', description: 'Application submitted' },
		{
			timestamp: '2026-02-16 14:25',
			description: `Limit changed from ${application.currentLimit.toLocaleString()} to ${application.requestedLimit.toLocaleString()}`,
		},
		{ timestamp: '2026-02-16 14:30', description: 'Under review' },
	]

	const handleSave = () => {
		const limitValue = parseInt(newLimit)
		if (!newLimit || isNaN(limitValue)) {
			setError('Please enter a valid limit amount')
			return
		}
		if (!reason) {
			setError('Please select a change reason')
			return
		}
		if (limitValue > 1000000 && reason !== 'special-risk') {
			setError('Special Risk reason required for limits over 1,000,000')
			return
		}
		onSave(application.id, limitValue, reason)
		onClose()
	}

	const limitValue = parseInt(newLimit)
	const showSpecialRiskOption = limitValue > 1000000

	return (
		<div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4'>
			<div className='bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col'>
				{/* Header */}
				<div className='flex items-center justify-between px-6 py-4 border-b border-gray-200'>
					<h2 className='text-lg font-semibold text-gray-900'>
						Edit Credit Limit Request
					</h2>
					<button
						onClick={onClose}
						className='text-gray-400 hover:text-gray-600 transition-colors'
					>
						<X className='w-5 h-5' />
					</button>
				</div>

				{/* Content */}
				<div className='flex-1 overflow-y-auto'>
					<div className='p-6 space-y-6'>
						{/* Client Info Block */}
						<div className='bg-gray-50 rounded-lg p-4 space-y-2'>
							<h3 className='text-sm font-semibold text-gray-700 mb-3'>
								Client Information
							</h3>
							<div className='grid grid-cols-2 gap-4'>
								<div>
									<p className='text-xs text-gray-500'>Full Name</p>
									<p className='text-sm text-gray-900 mt-1'>
										{application.fullName}
									</p>
								</div>
								<div>
									<p className='text-xs text-gray-500'>Client ID</p>
									<p className='text-sm text-gray-900 mt-1'>
										{application.clientId}
									</p>
								</div>
								<div>
									<p className='text-xs text-gray-500'>
										Account Number
									</p>
									<p className='text-sm text-gray-900 mt-1'>
										{application.accountNumber}
									</p>
								</div>
								<div>
									<p className='text-xs text-gray-500'>
										Current Limit
									</p>
									<p className='text-sm text-gray-900 mt-1'>
										${application.currentLimit.toLocaleString()}
									</p>
								</div>
							</div>
						</div>

						{/* Editable Fields */}
						<div className='space-y-4'>
							<div>
								<label
									htmlFor='newLimit'
									className='block text-sm font-medium text-gray-700 mb-2'
								>
									New Limit <span className='text-red-500'>*</span>
								</label>
								<div className='relative'>
									<span className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-500'>
										$
									</span>
									<input
										id='newLimit'
										type='text'
										value={newLimit}
										onChange={(e) => {
											setNewLimit(e.target.value)
											setError('')
										}}
										className='w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2F6BFF] focus:border-transparent outline-none transition-all'
										placeholder='Enter new limit amount'
									/>
								</div>
								<p className='text-xs text-gray-500 mt-1'>
									Enter the new credit limit amount
								</p>
							</div>

							<div>
								<label
									htmlFor='reason'
									className='block text-sm font-medium text-gray-700 mb-2'
								>
									Change Reason <span className='text-red-500'>*</span>
								</label>
								<select
									id='reason'
									value={reason}
									onChange={(e) => {
										setReason(e.target.value)
										setError('')
									}}
									className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2F6BFF] focus:border-transparent outline-none transition-all appearance-none bg-white'
								>
									<option value=''>Select a reason</option>
									<option value='credit-increase'>
										Credit Increase Request
									</option>
									<option value='risk-adjustment'>
										Risk Profile Adjustment
									</option>
									<option value='income-verification'>
										Income Verification
									</option>
									{showSpecialRiskOption && (
										<option
											value='special-risk'
											className='bg-amber-50'
										>
											Special Risk Assessment (Required for
											&gt;$1,000,000)
										</option>
									)}
								</select>
								{showSpecialRiskOption && (
									<p className='text-xs text-amber-600 mt-1'>
										⚠️ Special Risk Assessment is required for limits
										exceeding $1,000,000
									</p>
								)}
							</div>

							{error && (
								<div className='p-3 bg-red-50 border border-red-200 rounded-lg'>
									<p className='text-sm text-red-700'>{error}</p>
								</div>
							)}
						</div>

						{/* Session Activity Log */}
						<div className='border-t border-gray-200 pt-6'>
							<h3 className='text-sm font-semibold text-gray-700 mb-4'>
								Session Activity Log
							</h3>
							<div className='space-y-3 max-h-48 overflow-y-auto'>
								{activityLog.map((entry, index) => (
									<div
										key={index}
										className='flex gap-3 pb-3 border-b border-gray-100 last:border-0'
									>
										<div className='flex-shrink-0 mt-0.5'>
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
					</div>
				</div>

				{/* Actions */}
				<div className='flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200 bg-gray-50'>
					<button
						onClick={onClose}
						className='px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors'
					>
						Cancel
					</button>
					<button
						onClick={handleSave}
						className='px-4 py-2 text-sm font-medium text-white bg-[#2F6BFF] rounded-lg hover:bg-[#2557E0] transition-colors'
					>
						Save Changes
					</button>
				</div>
			</div>
		</div>
	)
}
