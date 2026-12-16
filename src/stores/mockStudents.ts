import type { Students } from '@/types/Student.interface.ts'

export const mockStudents: Students[] = [
	{
		id: 'mock-1', firstName: 'Иван', lastName: 'Иванов', sex: 'Мужской',
		nationality: 'Русский', height: 180, weight: 75, dateOfBirth: '2004-03-15',
		phoneNumber: '+7 900 000-00-01', schoolName: 'Сибирский федеральный университет', group: 'ИВТ-21',
		address: { index: '660000', country: 'Россия', place: 'Красноярский край', city: 'Красноярск', street: 'Ленина', house: '10', room: '15' },
	},
	{
		id: 'mock-2', firstName: 'Анна', lastName: 'Петрова', sex: 'Женский',
		nationality: 'Русская', height: 165, weight: 55, dateOfBirth: '2005-07-22',
		phoneNumber: '+7 900 000-00-02', schoolName: 'Сибирский федеральный университет', group: 'ИВТ-22',
		address: { index: '660001', country: 'Россия', place: 'Красноярский край', city: 'Красноярск', street: 'Мира', house: '25', room: '8' },
	},
	{
		id: 'mock-3', firstName: 'Дмитрий', lastName: 'Сидоров', sex: 'Мужской',
		nationality: 'Русский', height: 175, weight: 70, dateOfBirth: '2004-11-03',
		phoneNumber: '+7 900 000-00-03', schoolName: 'Сибирский федеральный университет', group: 'ИВТ-21',
		address: { index: '660002', country: 'Россия', place: 'Красноярский край', city: 'Красноярск', street: 'Свердловская', house: '12' },
	},
]
