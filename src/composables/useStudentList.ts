import { computed, ref } from 'vue'
import { useStudentsStore } from '@/stores/students'
import type { StudentSearchField } from '@/types/StudentForm'

export function useStudentList() {
	const studentsStore = useStudentsStore()
	const searchInput = ref('')
	const searchField = ref<StudentSearchField>('name')
	const selectedStudents = ref<string[]>([])
	function deleteSelectedStudents() {
		for (const id of selectedStudents.value) {
			studentsStore.removeStudent(id)
		}
		selectedStudents.value = []
	}
	const selectedCount = computed(
		() =>
			studentsStore.students.filter((student) =>
				selectedStudents.value.includes(student.id),
			).length,
	)
	const totalCount = computed(() => studentsStore.students.length)
	const students = computed(() => {
		const query = searchInput.value.trim().toLocaleLowerCase().replace(/\s+/g, ' ')
		if (!query) return studentsStore.students
		return studentsStore.students.filter((student) => {
			if (searchField.value === 'phone') {
				const digits = query.replace(/\D/g, '')
				return digits.length > 0 && student.phoneNumber.replace(/\D/g, '').includes(digits)
			}
			const name = `${student.firstName} ${student.lastName}`.toLocaleLowerCase()
			const reversedName = `${student.lastName} ${student.firstName}`.toLocaleLowerCase()
			return name.includes(query) || reversedName.includes(query)
		})
	})

	return { searchInput, searchField, selectedStudents, selectedCount, totalCount, students, deleteSelectedStudents }
}
