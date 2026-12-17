import type { Students } from '@/types/Student.interface'

export type StudentEditForm = Omit<Students, 'height' | 'weight'> & {
	height: string
	weight: string
}

export type StudentCreateForm = Omit<StudentEditForm, 'id'>
export type StudentSearchField = 'name' | 'phone'

export interface StudentPageProps {
	id: string
}
