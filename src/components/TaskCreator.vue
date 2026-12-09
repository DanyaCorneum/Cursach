<script setup lang="ts">
import { reactive } from 'vue'
import Input from '@/components/Input.vue'
import Button from '@/components/Button.vue'
import { useStudentsStore } from '@/stores/students'

const store = useStudentsStore()
const emptyForm = () => ({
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
const form = reactive(emptyForm())

function numericValue(value: string) {
	const cleaned = value.replace(/,/g, '.').replace(/[^0-9.]/g, '')
	const dot = cleaned.indexOf('.')
	return dot === -1 ? cleaned : cleaned.slice(0, dot + 1) + cleaned.slice(dot + 1).replace(/\./g, '')
}

function sanitizeNumericInput(event: Event) {
	const input = event.target as HTMLInputElement
	input.value = numericValue(input.value)
}

function createStudent() {
	store.addStudent({
		...form,
		id: crypto.randomUUID(),
		height: Number(form.height),
		weight: Number(form.weight),
		address: { ...form.address },
	})
	Object.assign(form, emptyForm())
}
</script>

<template>
	<form class="task-creator" @submit.prevent="createStudent">
		<h2>Добавить студента</h2>
		<label>Имя<Input v-model="form.firstName" icon="person" required /></label>
		<label>Фамилия<Input v-model="form.lastName" icon="person-vcard" required /></label>
		<label>Пол<Input v-model="form.sex" icon="gender-ambiguous" required /></label>
		<label
			>Национальность<Input v-model="form.nationality" icon="globe" required
		/></label>
		<label
			>Рост, см<Input
				:model-value="form.height" @update:model-value="form.height = numericValue($event)" icon="arrows-vertical" @blur="form.height = Number(form.height) > 0 ? form.height : ''"
				type="text" @input="sanitizeNumericInput" inputmode="decimal" pattern="[0-9]+([.,][0-9]+)?"
				min="0.01"
				step="any"
				required
		/></label>
		<label
			>Вес, кг<Input
				:model-value="form.weight" @update:model-value="form.weight = numericValue($event)" icon="speedometer" @blur="form.weight = Number(form.weight) > 0 ? form.weight : ''"
				type="text" @input="sanitizeNumericInput" inputmode="decimal" pattern="[0-9]+([.,][0-9]+)?"
				min="0.01"
				step="any"
				required
		/></label>
		<label
			>Дата рождения<Input
				v-model="form.dateOfBirth" icon="calendar-event"
				type="date"
				required
		/></label>
		<label
			>Телефон<Input v-model="form.phoneNumber" icon="telephone" type="tel" required
		/></label>
		<label
			>Учебное заведение<Input v-model="form.schoolName" icon="building" required
		/></label>
		<label>Группа<Input v-model="form.group" icon="people" required /></label>
		<fieldset>
			<h2>Адрес</h2>
			<label>Индекс<Input v-model="form.address.index" icon="envelope" required /></label>
			<label
				>Страна<Input v-model="form.address.country" icon="globe" required
			/></label>
			<label
				>Населённый пункт<Input v-model="form.address.place" icon="geo" required
			/></label>
			<label>Город<Input v-model="form.address.city" icon="buildings" required /></label>
			<label>Улица<Input v-model="form.address.street" icon="signpost" required /></label>
			<label>Дом<Input v-model="form.address.house" icon="house" required /></label>
			<label
				>Квартира (необязательно)<Input v-model="form.address.room" icon="door-open"
			/></label>
		</fieldset>
		<Button variant="success" type="submit">Создать студента</Button>
	</form>
</template>

<style scoped>
.task-creator {
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	gap: 10px 14px;
	align-content: start;
	min-width: 0;
	padding: 20px;
	background: rgb(22 21 32 / 0.73);
	border-radius: 10px;
}
label {
	display: block;
	min-width: 0;
	color: var(--color-text);
	margin: 2px;
}
fieldset {
	display: contents;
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
