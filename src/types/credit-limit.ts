export type ApplicationStatus = 'new' | 'approved' | 'rejected'
export type StatusFilter = 'all' | ApplicationStatus

export type Application = {
	id: string
	clientId: string
	name: string
	account: string
	currentLimit: number
	requestedLimit: number
	status: ApplicationStatus
}

export type StatusCounts = Record<StatusFilter, number>

export type ChangeLog = {
	applicationId: string
	oldLimit: number
	newLimit: number
	reason: string
	changedAt: string
}

export type SessionLogAction = 'limit_changed' | 'status_changed'

export interface SessionLogEntry {
	id: string
	createdAt: string
	action: SessionLogAction
	applicationId: string
	message: string
}
