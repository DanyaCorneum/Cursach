import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Students } from '@/types/Student.interface.ts'

export const useStudentsStore = defineStore('students', () => {
	const students = ref<Students[]>([])

	function getStudents () : Students[] {
		try {
			const stored = JSON.parse(localStorage.getItem('students') ?? '[]')
			students.value = Array.isArray(stored) ? stored : []
		} catch {
			students.value = []
		}
		return students.value
	}
	const setToLocalStorage = () => {
		localStorage.setItem('students', JSON.stringify(students.value))
	}
	const addStudent = (student: Students) => {
		students.value.push(student)
		setToLocalStorage()
	}
	const removeStudent = (id: string) => {
		students.value = students.value.filter((item) => item.id !== id)
		setToLocalStorage()
	}
	const getStudent = (id: string) => {
		return students.value.find((item) => item.id === id)
	}
	const updateStudent = (student: Students) => {
		const index = students.value.findIndex((item) => item.id === student.id)
		if (index !== -1) {
			students.value[index] = student
			setToLocalStorage()
		}
	}

	getStudents()

	return {
		students,
		setToLocalStorage,
		getStudent,
		addStudent,
		removeStudent,
		updateStudent,

	}
})
