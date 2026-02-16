'use client'

import {
	fetchApplications,
	updateApplicationLimit,
} from '@/api/credit-limit.api'
import { useCreditLimitStore } from '@/store/creditLimit.store'
import { StatusFilter } from '@/types/credit-limit'
import { useEffect, useMemo, useState } from 'react'

export const useCreditLimitRequests = () => {
	const { applications, setApplications, updateApplication } =
		useCreditLimitStore()

	const [loading, setLoading] = useState<boolean>(false)
	const [error, setError] = useState<string | null>(null)

	const [searchQuery, setSearchQuery] = useState<string>('')
	const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')

	const [currentPage, setCurrentPage] = useState<number>(1)

	const itemsPerPage = 8

	const loadApplications = async () => {
		try {
			setLoading(true)
			const data = await fetchApplications()
			setApplications(data)
		} catch {
			setError('Не удалось загрузить данные')
		} finally {
			setLoading(false)
		}
	}

	useEffect(() => {
		loadApplications()
	}, [])

	const filteredApplications = useMemo(() => {
		return applications.filter((app) => {
			const matchesSearch = app.name
				.toLowerCase()
				.includes(searchQuery.toLowerCase())

			const matchesStatus =
				statusFilter === 'all' || app.status === statusFilter

			return matchesSearch && matchesStatus
		})
	}, [applications, searchQuery, statusFilter])

	const totalPages = Math.ceil(filteredApplications.length / itemsPerPage)

	const paginatedApplications = useMemo(() => {
		const startIndex = (currentPage - 1) * itemsPerPage
		return filteredApplications.slice(startIndex, startIndex + itemsPerPage)
	}, [filteredApplications, currentPage])

	const saveApplication = async (
		id: string,
		newLimit: number,
		reason: string
	) => {
		try {
			setLoading(true)

			await updateApplicationLimit(id, newLimit)

			updateApplication(id, newLimit, reason)
		} catch {
			setError('Не удалось обновить приложение')
		} finally {
			setLoading(false)
		}
	}

	return {
		loading,
		error,
		applications: paginatedApplications,
		totalPages,
		currentPage,
		setCurrentPage,
		searchQuery,
		setSearchQuery,
		statusFilter,
		setStatusFilter,
		saveApplication,
		filteredTotal: filteredApplications.length,
	}
}
