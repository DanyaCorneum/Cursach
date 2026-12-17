<script setup lang="ts">
import Button from '@/components/Button.vue'
import StudentFormFields from '@/components/StudentFormFields.vue'
import { useCreateStudentForm } from '@/composables/useCreateStudentForm'

const { form, createStudent } = useCreateStudentForm()
</script>

<template>
	<form class="task-creator student-form" @submit.prevent="createStudent">
		<h2>Добавить студента</h2>
		<StudentFormFields v-model="form" />
		<Button variant="success" type="submit">Создать студента</Button>
	</form>
</template>

<style scoped>
.task-creator {
	--student-form-label-margin: 2px;
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	gap: 10px 14px;
	align-content: start;
	min-width: 0;
	padding: 20px;
	background: rgb(22 21 32 / 0.73);
	border-radius: 10px;
}
h2 {
  font-family: Oswald, sans-serif;
	grid-column: 1 / -1;
	margin: 0;
	color: var(--color-text);
}
.task-creator > button {
	grid-column: 1 / -1;
}
@media (max-width: 700px) {
	.task-creator {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}
}
@media (max-width: 400px) {
	.task-creator {
		grid-template-columns: minmax(0, 1fr);
	}
}
</style>
