<script setup lang="ts">
import TaskContainer from '@/components/TaskContainer.vue'
import { useStudentsStore } from '@/stores/students'
import TaskCreator from '@/components/TaskCreator.vue'
import Button from '@/components/Button.vue'
import TaskSearch from '@/components/TaskSearch.vue'
import TaskTracker from '@/components/TaskTracker.vue'
import { computed, ref } from 'vue'
import type { Students } from '@/types/Student.interface.ts'

const studentsStore = useStudentsStore()
const searchInput = ref('')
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
const students = computed<Array<Students>>(() => {
	const query = searchInput.value.trim().toLocaleLowerCase()
	return studentsStore.students.filter((student) =>
		(student.firstName + student.lastName)
			.toLocaleLowerCase()
			.includes(query),
	)
})
</script>

<template>
	<h1>Students Tracker для курсовой</h1>
	<h3>Очень хочу хорошую оценку</h3>
	<main class="main">
		<div class="search"><TaskSearch v-model="searchInput" /></div>
		<div class="student-list">
			<TaskTracker
				:completed="selectedCount"
				:total="studentsStore.students.length"
			/>
			<TaskContainer
				v-model="selectedStudents"
				class="tasks"
				:students="students"
			/>
			<Button variant="danger" class="clear" type="button" @click="deleteSelectedStudents">Удалить</Button>
		</div>
		<TaskCreator class="create"></TaskCreator>
	</main>
</template>

<style scoped>
h1 {
	font-family: Oswald, sans-serif;
	font-weight: 700;
	font-size: 100px;
}
h1,
h3 {
	color: var(--color-text);
}
.main {
	display: grid;
	grid-template-columns: minmax(0, 2fr) minmax(240px, 1fr);
	grid-template-rows: auto auto;
	gap: 10px;
	max-width: 1400px;
}
.search {
	grid-column: 1 / -1;
	grid-row: 1;
}
.student-list {
	grid-column: 2;
	grid-row: 2;
	display: flex;
	flex-direction: column;
	gap: 10px;
	min-width: 0;
}
.create {
	grid-column: 1;
	grid-row: 2;
}
.clear {
	font-size: 20px;
	font-weight: 700;
}
@media (max-width: 850px) {
	.main {
		grid-template-columns: minmax(0, 1fr);
	}
	.create {
		grid-column: 1;
		grid-row: 2;
	}
	.student-list {
		grid-column: 1;
		grid-row: 3;
	}
}
</style>
