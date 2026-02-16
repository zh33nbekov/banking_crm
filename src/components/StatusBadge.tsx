type StatusBadgeProps = {
	status: 'new' | 'approved' | 'rejected'
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
	const styles = {
		new: 'bg-slate-100 text-slate-700 border-slate-200',
		approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
		rejected: 'bg-red-50 text-red-700 border-red-200',
	}

	const labels = {
		new: 'Новый',
		approved: 'Одобренный',
		rejected: 'Отклоненный',
	}

	return (
		<span
			className={`inline-flex items-center px-2.5 py-1 rounded-md border text-xs font-medium ${styles[status]}`}
		>
			{labels[status]}
		</span>
	)
}
