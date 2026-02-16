'use client'

type EditLimitFormProps = {
	newLimit: string
	onNewLimitChange: (v: string) => void
	reason: string
	onReasonChange: (v: string) => void
	error: string
	onClearError: () => void
}

export const EditLimitForm = ({
	newLimit,
	onNewLimitChange,
	reason,
	onReasonChange,
	error,
	onClearError,
}: EditLimitFormProps) => {
	const limitValue = parseInt(newLimit, 10)
	const showSpecialRiskOption =
		Number.isFinite(limitValue) && limitValue > 1_000_000

	return (
		<div className='space-y-4'>
			<div>
				<label
					htmlFor='newLimit'
					className='block text-sm font-medium text-gray-700 mb-2'
				>
					Новый лимит <span className='text-red-500'>*</span>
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
							onNewLimitChange(e.target.value)
							onClearError()
						}}
						className='w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2F6BFF] focus:border-transparent outline-none transition-all'
						placeholder='Введите новый лимит'
						inputMode='numeric'
					/>
				</div>

				<p className='text-xs text-gray-500 mt-1'>
					Введите сумму нового кредитного лимита
				</p>
			</div>

			<div>
				<label
					htmlFor='reason'
					className='block text-sm font-medium text-gray-700 mb-2'
				>
					Причина изменения <span className='text-red-500'>*</span>
				</label>

				<select
					id='reason'
					value={reason}
					onChange={(e) => {
						onReasonChange(e.target.value)
						onClearError()
					}}
					className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2F6BFF] focus:border-transparent outline-none transition-all appearance-none bg-white'
				>
					<option value=''>Выберите причину</option>
					<option value='credit-increase'>
						Запрос на увеличение кредита
					</option>
					<option value='risk-adjustment'>
						Корректировка профиля рисков
					</option>
					<option value='income-verification'>Подтверждение дохода</option>

					{showSpecialRiskOption && (
						<option value='special-risk' className='bg-amber-50'>
							Специальная причина (Требуется для &gt; 1 000 000)
						</option>
					)}
				</select>

				{showSpecialRiskOption && (
					<p className='text-xs text-amber-600 mt-1'>
						⚠️ При превышении лимитов (1,000,000) требуется специальная
						причина
					</p>
				)}
			</div>

			{error && (
				<div className='p-3 bg-red-50 border border-red-200 rounded-lg'>
					<p className='text-sm text-red-700'>{error}</p>
				</div>
			)}
		</div>
	)
}
