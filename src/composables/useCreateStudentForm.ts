import { ref } from 'vue'
import { useStudentsStore } from '@/stores/students'
import type { StudentCreateForm } from '@/types/StudentForm'
import { parsePositiveNumber } from './studentFormFields'

const emptyForm = (): StudentCreateForm => ({
	firstName: '',
	lastName: '',
	sex: '',
	nationality: '',
	height: '',
	weight: '',
	dateOfBirth: '',
	phoneNumber: '',
	schoolName: '',
	group: '',
	address: {
		index: '',
		country: '',
		place: '',
		city: '',
		street: '',
		house: '',
		room: '',
	},
})

export function useCreateStudentForm() {
	const store = useStudentsStore()
	const form = ref(emptyForm())

	function createStudent() {
		const height = parsePositiveNumber(form.value.height)
		const weight = parsePositiveNumber(form.value.weight)
		if (height === undefined || weight === undefined) return

		store.addStudent({
			...form.value,
			id: crypto.randomUUID(),
			height,
			weight,
			address: { ...form.value.address },
		})
		form.value = emptyForm()
	}

	return { form, createStudent }
}
