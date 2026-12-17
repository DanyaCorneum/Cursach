<script setup lang="ts" generic="T extends StudentCreateForm">
import Input from '@/components/Input.vue'
import SexSelect from '@/components/SexSelect.vue'
import {
	phonePattern,
	positiveNumericValue,
	postalIndexPattern,
	sanitizeNumericInput,
	sanitizePhoneInput,
	sanitizePostalIndexInput,
} from '@/composables/studentFormFields'
import type { Address } from '@/types/Address'
import type { StudentCreateForm } from '@/types/StudentForm'

const form = defineModel<T>({ required: true })

function updateField<K extends Exclude<keyof StudentCreateForm, 'address'>>(
	field: K,
	value: T[K],
) {
	form.value = { ...form.value, [field]: value }
}

function updateAddress<K extends keyof Address>(field: K, value: Address[K]) {
	form.value = {
		...form.value,
		address: { ...form.value.address, [field]: value },
	}
}
</script>

<template>
	<label
		>Имя<Input
			:model-value="form.firstName"
			@update:model-value="updateField('firstName', $event)"
			icon="person"
			required
	/></label>
	<label
		>Фамилия<Input
			:model-value="form.lastName"
			@update:model-value="updateField('lastName', $event)"
			icon="person-vcard"
			required
	/></label>
	<label
		>Пол<SexSelect
			:model-value="form.sex"
			@update:model-value="updateField('sex', $event)"
	/></label>
	<label
		>Национальность<Input
			:model-value="form.nationality"
			@update:model-value="updateField('nationality', $event)"
			icon="globe"
			required
	/></label>
	<label
		>Рост, см<Input
			:model-value="form.height"
			@update:model-value="updateField('height', $event)"
			icon="arrows-vertical"
			@blur="updateField('height', positiveNumericValue(form.height))"
			@input.capture="sanitizeNumericInput"
			inputmode="decimal"
			pattern="[0-9]+([.,][0-9]+)?"
			required
	/></label>
	<label
		>Вес, кг<Input
			:model-value="form.weight"
			@update:model-value="updateField('weight', $event)"
			icon="speedometer"
			@blur="updateField('weight', positiveNumericValue(form.weight))"
			@input.capture="sanitizeNumericInput"
			inputmode="decimal"
			pattern="[0-9]+([.,][0-9]+)?"
			required
	/></label>
	<label
		>Дата рождения<Input
			:model-value="form.dateOfBirth"
			@update:model-value="updateField('dateOfBirth', $event)"
			icon="calendar-event"
			type="date"
			required
	/></label>
	<label
		>Телефон<Input
			:model-value="form.phoneNumber"
			@update:model-value="updateField('phoneNumber', $event)"
			icon="telephone"
			type="tel"
			:pattern="phonePattern"
			@input.capture="sanitizePhoneInput"
			title="Например, +7 900 000-00-00 или 89000000000"
			required
	/></label>
	<label
		>Учебное заведение<Input
			:model-value="form.schoolName"
			@update:model-value="updateField('schoolName', $event)"
			icon="building"
			required
	/></label>
	<label
		>Группа<Input
			:model-value="form.group"
			@update:model-value="updateField('group', $event)"
			icon="people"
			required
	/></label>
	<section class="student-form-address">
		<h2>Адрес</h2>
		<label
			>Индекс<Input
				:model-value="form.address.index"
				@update:model-value="updateAddress('index', $event)"
				icon="envelope"
				inputmode="numeric"
				:pattern="postalIndexPattern"
				@input.capture="sanitizePostalIndexInput"
				title="Введите 6 цифр"
				required
		/></label>
		<label
			>Страна<Input
				:model-value="form.address.country"
				@update:model-value="updateAddress('country', $event)"
				icon="globe"
				required
		/></label>
		<label
			>Населённый пункт<Input
				:model-value="form.address.place"
				@update:model-value="updateAddress('place', $event)"
				icon="geo"
				required
		/></label>
		<label
			>Город<Input
				:model-value="form.address.city"
				@update:model-value="updateAddress('city', $event)"
				icon="buildings"
				required
		/></label>
		<label
			>Улица<Input
				:model-value="form.address.street"
				@update:model-value="updateAddress('street', $event)"
				icon="signpost"
				required
		/></label>
		<label
			>Дом<Input
				:model-value="form.address.house"
				@update:model-value="updateAddress('house', $event)"
				icon="house"
				required
		/></label>
		<label
			>Квартира (необязательно)<Input
				:model-value="form.address.room"
				@update:model-value="updateAddress('room', $event)"
				icon="door-open"
		/></label>
	</section>
</template>
