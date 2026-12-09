<script setup lang="ts">
const model = defineModel<string>({ default: '' })
</script>

<template>
	<textarea v-model="model" class="textarea"></textarea>
</template>

<style scoped>
.textarea {
	width: 100%;
	min-height: 100px;
	padding: 8px 12px;
	color: var(--color-text);
	background: var(--glass-field);
	box-shadow: inset 0 1px 0 var(--glass-highlight);
	border: 0;
	border-radius: 8px;
	resize: vertical;
	transition:
		background-color 200ms ease,
		box-shadow 200ms ease;
}

.textarea::placeholder {
	color: var(--color-placeholder);
}

.textarea:hover {
	background: var(--glass-field-hover);
}

.textarea:focus-visible {
	outline: 2px solid var(--color-focus);
	outline-offset: 2px;
	box-shadow: 0 0 12px var(--color-focus-glow);
}
</style>
