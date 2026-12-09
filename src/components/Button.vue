<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'primary' | 'success' | 'danger' | 'warning' | 'secondary' }>(), {
	variant: 'primary',
})
</script>

<template>
	<button class="button text-white" :class="`button--${variant}`">
		<span class="button__content"><slot /></span>
	</button>
</template>

<style scoped>
.button {
	--button-background: var(--glass-highlight);
	--button-accent: rgb(170 156 255 / 0.75);
	--button-glow: rgb(135 120 227 / 0.47);
	--button-outline: var(--color-focus);
	background: var(--button-background);
	backdrop-filter: blur(12px);
	box-shadow: inset 0 1px 0 var(--glass-highlight-strong);
	position: relative;
	transition: 200ms ease;
	border: 0;
	overflow: hidden;
	border-radius: 8px;
	padding: 0.5rem 2rem;
}
.button--success {
	--button-background: rgb(34 120 76 / 0.45);
	--button-accent: rgb(134 239 172 / 0.85);
	--button-glow: rgb(34 197 94 / 0.47);
	--button-outline: #86efac;
}
.button--danger {
	--button-background: rgb(153 45 53 / 0.45);
	--button-accent: rgb(252 165 165 / 0.85);
	--button-glow: rgb(239 68 68 / 0.47);
	--button-outline: #fca5a5;
}
.button--warning {
	--button-background: rgb(146 98 18 / 0.5);
	--button-accent: rgb(253 224 71 / 0.85);
	--button-glow: rgb(245 158 11 / 0.47);
	--button-outline: #fde047;
}
.button--secondary {
	--button-background: rgb(90 96 112 / 0.45);
	--button-accent: rgb(203 213 225 / 0.85);
	--button-glow: rgb(148 163 184 / 0.47);
	--button-outline: #cbd5e1;
}
.button__content {
	position: relative;
	z-index: 1;
}
.button::before {
	content: '';
	position: absolute;
	bottom: 1%;
	right: 25%;
	background: var(--button-accent);
	width: 50%;
	height: 2px;
	border-radius: 10px;
	opacity: 0;
	transition: 100ms ease;
}
.button::after {
	content: '';
	display: block;
	position: absolute;
	width: 100%;
	height: 60%;
	bottom: 0;
	right: 0;
	border-radius: 2px;
	pointer-events: none;
	opacity: 0;
	transition: inherit;

	background: linear-gradient(transparent 0%, var(--button-glow) 100%);
}
.button:focus-visible {
	outline: 2px solid var(--button-outline);
	outline-offset: 1px;
}

.button:hover::after,
.button:focus-visible::after {
	opacity: 1;
}
.button:hover::before,
.button:focus-visible::before {
	opacity: 1;
	z-index: 1;
}
.button:active {
	outline: 2px solid var(--button-outline);
	outline-offset: 1px;
}
</style>
