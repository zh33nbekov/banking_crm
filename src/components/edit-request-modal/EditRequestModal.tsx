'use client'

import type { Application } from '@/types/credit-limit'
import { useMemo, useState } from 'react'
import { ActivityLog, type ActivityLogEntry } from './ActivityLog'
import { ClientInfoCard } from './ClientInfoCard'
import { EditLimitForm } from './EditLimitForm'
import { ModalShell } from './ModalShell'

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
	const [newLimit, setNewLimit] = useState<string>(
		application.requestedLimit.toString()
	)
	const [reason, setReason] = useState<string>('')
	const [error, setError] = useState<string>('')

	const activityLog: ActivityLogEntry[] = useMemo(
		() => [
			{
				timestamp: '2026-02-16 14:23',
				description: 'Поданная заявка',
			},
			{
				timestamp: '2026-02-16 14:25',
				description: `Лимит изменен с ${application.currentLimit.toLocaleString()} на ${application.requestedLimit.toLocaleString()}`,
			},
			{ timestamp: '2026-02-16 14:30', description: 'На рассмотрении' },
		],
		[application.currentLimit, application.requestedLimit]
	)

	const handleSave = () => {
		const limitValue = parseInt(newLimit, 10)

		if (!newLimit || Number.isNaN(limitValue)) {
			setError('Пожалуйста, введите действительную предельную сумму')
			return
		}
		if (!reason) {
			setError('Пожалуйста, выберите причину изменения')
			return
		}
		if (limitValue > 1_000_000 && reason !== 'special-risk') {
			setError('Для лимитов свыше 1 000 000 требуется особая причина')
			return
		}

		onSave(application.id, limitValue, reason)
		onClose()
	}

	const footer = (
		<div className='flex items-center justify-end gap-3'>
			<button
				onClick={onClose}
				className='px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors'
			>
				Отменить
			</button>
			<button
				onClick={handleSave}
				className='px-4 py-2 text-sm font-medium text-white bg-[#2F6BFF] rounded-lg hover:bg-[#2557E0] transition-colors'
			>
				Сохранить изменения
			</button>
		</div>
	)

	return (
		<ModalShell
			title='Редактировать запрос на установление кредитного лимита'
			onClose={onClose}
			footer={footer}
		>
			<div className='p-6 space-y-6'>
				<ClientInfoCard application={application} />

				<EditLimitForm
					newLimit={newLimit}
					onNewLimitChange={setNewLimit}
					reason={reason}
					onReasonChange={setReason}
					error={error}
					onClearError={() => setError('')}
				/>

				<ActivityLog items={activityLog} />
			</div>
		</ModalShell>
	)
}
