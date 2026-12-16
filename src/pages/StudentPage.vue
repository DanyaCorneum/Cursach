<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import Back from '@/components/Back.vue'
import Button from '@/components/Button.vue'
import Input from '@/components/Input.vue'
import { useStudentsStore } from '@/stores/students'
import type { Students } from '@/types/Student.interface'

const props = defineProps<{ id: string }>()
const store = useStudentsStore()
const router = useRouter()
const student = computed(() => store.getStudent(props.id))
const form = ref<(Omit<Students, 'height' | 'weight'> & { height: string; weight: string }) | null>(null)

function startEditing() {
	if (!student.value) {
		form.value = null
		return
	}
	form.value = {
		...student.value,
		address: { ...student.value.address },
		height: String(student.value.height),
		weight: String(student.value.weight),
	}
}

function saveStudent() {
	if (!form.value || !student.value) return
	const height = Number(form.value.height)
	const weight = Number(form.value.weight)
	if (!Number.isFinite(height) || !Number.isFinite(weight) || height <= 0 || weight <= 0) return
	store.updateStudent({ ...form.value, height, weight, address: { ...form.value.address } })
	router.push({ name: 'home' })
}

watch(() => props.id, startEditing, { immediate: true })
</script>

<template>
	<main class="student-page">
		<Back />
		<form v-if="student && form" class="student-details edit-form" @submit.prevent="saveStudent">
			<h1>Редактирование студента</h1>
			<label>Имя<Input v-model="form.firstName" icon="person" required /></label>
			<label>Фамилия<Input v-model="form.lastName" icon="person-vcard" required /></label>
			<label>Пол<Input v-model="form.sex" icon="gender-ambiguous" required /></label>
			<label>Национальность<Input v-model="form.nationality" icon="globe" required /></label>
			<label>Рост, см<Input v-model="form.height" icon="arrows-vertical" type="number" min="0.01" step="any" required /></label>
			<label>Вес, кг<Input v-model="form.weight" icon="speedometer" type="number" min="0.01" step="any" required /></label>
			<label>Дата рождения<Input v-model="form.dateOfBirth" icon="calendar-event" type="date" required /></label>
			<label>Телефон<Input v-model="form.phoneNumber" icon="telephone" type="tel" required /></label>
			<label>Учебное заведение<Input v-model="form.schoolName" icon="building" required /></label>
			<label>Группа<Input v-model="form.group" icon="people" required /></label>
			<h2>Адрес</h2>
			<label>Индекс<Input v-model="form.address.index" icon="envelope" required /></label>
			<label>Страна<Input v-model="form.address.country" icon="globe" required /></label>
			<label>Населённый пункт<Input v-model="form.address.place" icon="geo" required /></label>
			<label>Город<Input v-model="form.address.city" icon="buildings" required /></label>
			<label>Улица<Input v-model="form.address.street" icon="signpost" required /></label>
			<label>Дом<Input v-model="form.address.house" icon="house" required /></label>
			<label>Квартира (необязательно)<Input v-model="form.address.room" icon="door-open" /></label>
			<div class="actions">
				<Button type="submit" variant="success">Сохранить</Button>
				<Button type="button" variant="secondary" @click="router.push({ name: 'home' })">Отменить изменения</Button>
			</div>
		</form>
		<p v-else class="not-found">Студент не найден.</p>
	</main>
</template>

<style scoped>
.student-page { width: min(100%, 1448px); margin: 0 auto; padding: 24px; color: var(--color-text); }
.student-details { margin-top: 20px; padding: 28px; background: rgb(22 21 32 / 0.85); border-radius: 12px; }
h1, h2 { font-family: Oswald, sans-serif; }
h1 { margin-bottom: 28px; }
h2 { margin: 24px 0 16px; }
dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin: 0; }
dl div { min-width: 0; padding: 14px; background: var(--glass-field); border-radius: 10px; }
dt { color: var(--color-muted); font-weight: 400; }
dd { margin: 4px 0 0; overflow-wrap: anywhere; }
.not-found { margin-top: 24px; }
.edit-form { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; }
.edit-form h1, .edit-form h2, .actions { grid-column: 1 / -1; }
.edit-form h1, .edit-form h2 { margin: 0; }
.edit-form label { min-width: 0; }
.actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 12px; }
.edit-button { margin-top: 24px; }
</style>
