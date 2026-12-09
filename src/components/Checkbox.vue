<script setup lang="ts">
const model = defineModel<boolean>({ default: false })
</script>

<template>
	<label class="checkbox">
		<input v-model="model" class="checkbox__input" type="checkbox" />
		<span class="checkbox__label"><slot /></span>
	</label>
</template>

<style scoped>
.checkbox {
	display: inline-flex;
	align-items: center;
	gap: 10px;
	color: var(--color-text);
	cursor: pointer;
}

.checkbox__input {
	appearance: none;
	display: grid;
	place-content: center;
	flex: none;
	width: 18px;
	height: 18px;
	margin: 0;
	background: #55535e;
	border: 0;
	border-radius: 5px;
	cursor: pointer;
	transition:
		background 200ms ease,
		box-shadow 200ms ease;
}

.checkbox__input::before {
	content: '';
	width: 9px;
	height: 5px;
	border-left: 2px solid white;
	border-bottom: 2px solid white;
	transform: rotate(-45deg) scale(0);
	transition: transform 150ms ease;
}

.checkbox__input:hover {
	background: #706683;
}

.checkbox__input:checked {
	background: #5341c2;
	box-shadow: 0 0 8px rgba(83, 65, 194, 0.4);
}

.checkbox__input:checked::before {
	transform: rotate(-45deg) scale(1);
}

.checkbox__input:focus-visible {
	outline: 2px solid var(--color-focus);
	outline-offset: 3px;
}

.checkbox__input:disabled {
	opacity: 0.5;
	cursor: not-allowed;
}

.checkbox__label:empty {
	display: none;
}
</style>
