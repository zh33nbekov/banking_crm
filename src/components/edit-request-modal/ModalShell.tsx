'use client'

import { X } from 'lucide-react'
import type { ReactNode } from 'react'

type ModalShellProps = {
	title: string
	onClose: () => void
	children: ReactNode
	footer?: ReactNode
}

export const ModalShell = ({
	title,
	onClose,
	children,
	footer,
}: ModalShellProps) => {
	return (
		<div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4'>
			<div className='bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col'>
				<div className='flex items-center justify-between px-6 py-4 border-b border-gray-200'>
					<h2 className='text-lg font-semibold text-gray-900'>{title}</h2>
					<button
						onClick={onClose}
						className='text-gray-400 hover:text-gray-600 transition-colors'
						aria-label='Close'
					>
						<X className='w-5 h-5' />
					</button>
				</div>

				<div className='flex-1 overflow-y-auto'>{children}</div>

				{footer && (
					<div className='px-6 py-4 border-t border-gray-200 bg-gray-50'>
						{footer}
					</div>
				)}
			</div>
		</div>
	)
}
