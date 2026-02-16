'use client'

import type { Application } from '@/types/credit-limit'
import { maskAccountNumber } from '@/utils/maskAccount'

type ClientInfoCardProps = {
	application: Application
}

export const ClientInfoCard = ({ application }: ClientInfoCardProps) => {
	return (
		<div className='bg-gray-50 rounded-lg p-4 space-y-2'>
			<h3 className='text-sm font-semibold text-gray-700 mb-3'>
				Информация о клиенте
			</h3>

			<div className='grid grid-cols-2 gap-4'>
				<div>
					<p className='text-xs text-gray-500'>ФИО</p>
					<p className='text-sm text-gray-900 mt-1'>{application.name}</p>
				</div>

				<div>
					<p className='text-xs text-gray-500'>ID</p>
					<p className='text-sm text-gray-900 mt-1'>
						{application.clientId}
					</p>
				</div>

				<div>
					<p className='text-xs text-gray-500'>Номер счета</p>
					<p className='text-sm text-gray-900 mt-1'>
						{maskAccountNumber(application.account)}
					</p>
				</div>

				<div>
					<p className='text-xs text-gray-500'>Текущий лимит</p>
					<p className='text-sm text-gray-900 mt-1'>
						${application.currentLimit.toLocaleString()}
					</p>
				</div>
			</div>
		</div>
	)
}
