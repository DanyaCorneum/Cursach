<script setup lang="ts">
import { studentSexOptions } from '@/composables/studentFormFields'

const model = defineModel<string>({ required: true })
</script>

<template>
	<select v-model="model" class="sex-select" required>
		<option value="" disabled>Выберите пол</option>
		<option v-for="option in studentSexOptions" :key="option" :value="option">
			{{ option }}
		</option>
	</select>
</template>

<style scoped>
.sex-select {
	display: block;
	width: 100%;
	padding: 8px 12px;
	color: var(--color-text);
	background: var(--glass-field);
	box-shadow: inset 0 1px 0 var(--glass-highlight);
	border: 0;
	border-radius: 8px;
	color-scheme: dark;
}

.sex-select:invalid {
	color: var(--color-placeholder);
}

.sex-select option {
	color: var(--color-text);
}

.sex-select:hover {
	background: var(--glass-field-hover);
}

.sex-select:focus-visible {
	outline: 2px solid var(--color-focus);
	outline-offset: 2px;
	box-shadow: 0 0 12px var(--color-focus-glow);
}
</style>
