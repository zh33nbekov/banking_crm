import { initialApplications } from '@/consts/credit-limit'
import { Application } from '@/types/credit-limit'

export const fetchApplications = async (): Promise<Application[]> => {
	await new Promise((r) => setTimeout(r, 700)) // mock delay
	return initialApplications
}

export const updateApplicationLimit = async (
	id: string,
	newLimit: number
): Promise<{ success: boolean }> => {
	await new Promise((r) => setTimeout(r, 500))
	return { success: true }
}
