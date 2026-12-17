import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useStudentsStore } from '@/stores/students'
import { parsePositiveNumber, studentSexOptions } from './studentFormFields'
import type { StudentEditForm } from '@/types/StudentForm'

export function useEditStudentForm(studentId: () => string) {
	const store = useStudentsStore()
	const router = useRouter()
	const student = computed(() => store.getStudent(studentId()))
	const form = ref<StudentEditForm | null>(null)

	function startEditing() {
		if (!student.value) {
			form.value = null
			return
		}
		form.value = {
			...student.value,
			sex: studentSexOptions.includes(student.value.sex) ? student.value.sex : '',
			address: { ...student.value.address },
			height: student.value.height.toLocaleString('en-US', { useGrouping: false, maximumSignificantDigits: 17 }),
			weight: student.value.weight.toLocaleString('en-US', { useGrouping: false, maximumSignificantDigits: 17 }),
		}
	}

	function saveStudent() {
		if (!form.value || !student.value) return
		const height = parsePositiveNumber(form.value.height)
		const weight = parsePositiveNumber(form.value.weight)
		if (height === undefined || weight === undefined) return
		store.updateStudent({ ...form.value, height, weight, address: { ...form.value.address } })
		closeForm()
	}

	function closeForm() {
		router.push({ name: 'home' })
	}

	watch(studentId, startEditing, { immediate: true })

	return { student, form, saveStudent, closeForm }
}
