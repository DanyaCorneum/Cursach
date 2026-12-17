<script setup lang="ts">
import type { StudentSearchField } from '@/types/StudentForm'

const model = defineModel<StudentSearchField>({ default: 'name' })
</script>

<template>
	<select v-model="model" aria-label="Искать по" class="filter">
		<option value="name">Имя и фамилия</option>
		<option value="phone">Номер телефона</option>
	</select>
</template>

<style scoped>
.filter {
	padding: 8px 12px;
	color: var(--color-text);
	background: #292735;
	border: 0;
	border-radius: 8px;
}
.filter:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
</style>
