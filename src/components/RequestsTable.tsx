'use client'

import { StatusBadge } from '@/components/StatusBadge'
import type { Application } from '@/types/credit-limit'

type RequestsTableProps = {
	applications: Application[]
	onRowClick: (app: Application) => void
}

export const RequestsTable = ({
	applications,
	onRowClick,
}: RequestsTableProps) => {
	return (
		<div className='overflow-x-auto'>
			<table className='w-full'>
				<thead className='bg-gray-50 sticky top-0'>
					<tr>
						<th className='px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>
							ID
						</th>
						<th className='px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>
							ФИО
						</th>
						<th className='px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>
							Текущий лимит
						</th>
						<th className='px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>
							Запрашиваемый лимит
						</th>
						<th className='px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>
							Статус
						</th>
					</tr>
				</thead>

				<tbody className='divide-y divide-gray-100'>
					{applications.map((application) => (
						<tr
							key={application.id}
							onClick={() => onRowClick(application)}
							className='hover:bg-gray-50 cursor-pointer transition-colors'
						>
							<td className='px-6 py-4 text-sm text-gray-600'>
								{application.clientId}
							</td>
							<td className='px-6 py-4 text-sm text-gray-900 font-medium'>
								{application.name}
							</td>
							<td className='px-6 py-4 text-sm text-gray-900'>
								${application.currentLimit}
							</td>
							<td className='px-6 py-4 text-sm text-gray-900'>
								${application.requestedLimit}
							</td>
							<td className='px-6 py-4'>
								<StatusBadge status={application.status} />
							</td>
						</tr>
					))}
				</tbody>
			</table>

			{applications.length === 0 && (
				<div className='text-center py-12'>
					<p className='text-gray-500'>Не найдено ни одной заявки</p>
				</div>
			)}
		</div>
	)
}
