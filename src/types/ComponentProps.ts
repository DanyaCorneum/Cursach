import type { Students } from '@/types/Student.interface'

export interface ButtonProps {
	variant?: 'primary' | 'success' | 'danger' | 'warning' | 'secondary'
}

export interface InputProps {
	icon?: string
}

export interface TaskCardProps {
	title: string
	description?: string
	id: string
	sex: string
	phoneNumber: string
}

export interface TaskContainerProps {
	students: Pick<Students, 'id' | 'firstName' | 'lastName' | 'sex' | 'phoneNumber'>[]
}

export interface TaskTrackerProps {
	completed: number
	total: number
}
