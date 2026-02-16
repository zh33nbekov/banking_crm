export const maskAccountNumber = (
	account: string,
	options?: { showLast?: number; group?: number }
): string => {
	const showLast = options?.showLast ?? 4
	const group = options?.group ?? 5

	const digits = account.replace(/\D/g, '')
	if (digits.length === 0) return ''

	const last = digits.slice(-showLast)
	const prefix = digits.slice(0, Math.max(0, digits.length - showLast))

	const masked = '*'.repeat(Math.max(4, prefix.length))

	const firstGroup = digits.slice(0, Math.min(group, digits.length - showLast))
	if (!firstGroup) return `**** ${last}`

	return `${firstGroup} ${masked.slice(0, 4)} ${last}`
}
