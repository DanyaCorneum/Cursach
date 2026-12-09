import type { Address } from '@/types/Address.ts'

export interface Students {
	id: string
	firstName: string
	lastName: string
	sex: string
	nationality: string
	height: number
	weight: number
	dateOfBirth: string
	phoneNumber: string
	address: Address
	schoolName: string
	group: string
}
