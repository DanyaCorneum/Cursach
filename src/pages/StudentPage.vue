<script setup lang="ts">
import Back from '@/components/Back.vue'
import Button from '@/components/Button.vue'
import StudentFormFields from '@/components/StudentFormFields.vue'
import { useEditStudentForm } from '@/composables/useEditStudentForm'
import type { StudentPageProps } from '@/types/StudentForm'

const props = defineProps<StudentPageProps>()
const { student, form, saveStudent, closeForm } = useEditStudentForm(() => props.id)
</script>

<template>
	<main class="student-page">
		<Back />
		<form v-if="student && form" class="student-details edit-form student-form" @submit.prevent="saveStudent">
			<h1>Редактирование студента</h1>
			<StudentFormFields v-model="form" />
			<div class="actions">
				<Button type="submit" variant="success">Сохранить</Button>
				<Button type="button" variant="secondary" @click="closeForm">Отменить изменения</Button>
			</div>
		</form>
		<p v-else class="not-found">Студент не найден.</p>
	</main>
</template>

<style scoped>
.student-page { width: min(100%, 1448px); margin: 0 auto; padding: 24px; color: var(--color-text); }
.student-details { margin-top: 20px; padding: 28px; background: rgb(22 21 32 / 0.85); border-radius: 12px; }
h1 { font-family: Oswald, sans-serif; }
h1 { margin-bottom: 28px; }
dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin: 0; }
dl div { min-width: 0; padding: 14px; background: var(--glass-field); border-radius: 10px; }
dt { color: var(--color-muted); font-weight: 400; }
dd { margin: 4px 0 0; overflow-wrap: anywhere; }
.not-found { margin-top: 24px; }
.edit-form { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; }
.edit-form h1, .actions { grid-column: 1 / -1; }
.edit-form h1 { margin: 0; }
.actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 12px; }
.edit-button { margin-top: 24px; }
</style>
