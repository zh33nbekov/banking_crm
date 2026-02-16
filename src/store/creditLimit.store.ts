'use client'

import { Application, ChangeLog } from '@/types/credit-limit'
import { create } from 'zustand'

type CreditLimitState = {
	applications: Application[]
	history: ChangeLog[]
	setApplications: (apps: Application[]) => void
	updateApplication: (id: string, newLimit: number, reason: string) => void
}

export const useCreditLimitStore = create<CreditLimitState>((set) => ({
	applications: [],
	history: [],

	setApplications: (apps) => set({ applications: apps }),

	updateApplication: (id, newLimit, reason) =>
		set((state) => {
			const target = state.applications.find((a) => a.id === id)
			if (!target) return state

			const log: ChangeLog = {
				applicationId: id,
				oldLimit: target.requestedLimit,
				newLimit,
				reason,
				changedAt: new Date().toISOString(),
			}

			return {
				applications: state.applications.map((app) =>
					app.id === id ? { ...app, requestedLimit: newLimit } : app
				),
				history: [...state.history, log],
			}
		}),
}))
