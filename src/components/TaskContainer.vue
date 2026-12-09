<script setup lang="ts">
import type { Students } from '@/types/Student.interface.ts'
import TaskCard from '@/components/TaskCard.vue'

defineProps<{
	students: Array<Pick<Students, 'id' | 'firstName' | 'lastName' | 'sex' | 'phoneNumber'>>
}>()
const selected = defineModel<string[]>({ default: () => [] })

function setSelected(id: string, checked: boolean) {
	selected.value = checked ? [...selected.value, id] : selected.value.filter((item) => item !== id)
}
</script>

<template>
	<section class="tasks">
		<ul class="tasks__container">
			<TaskCard
				v-for="student in students"
				:key="student.id"
				:title="student.firstName"
				:description="student.lastName"
        :sex="student.sex"
        :phoneNumber="student.phoneNumber"
				:id="student.id"
				:model-value="selected.includes(student.id)"
				@update:model-value="setSelected(student.id, $event)"
			/>
		</ul>
	</section>
</template>

<style scoped>
.tasks {
	padding: 10px;
	width: 100%;
  flex: 1;
  overflow: auto;
	background: rgb(22 21 32 / 0.73);
	border-radius: 10px;
}
.tasks__container {
	display: flex;
	flex-direction: column;
  justify-content: center;
	gap: 10px;
  padding: 0;
}
</style>
