<script setup lang="ts">
import Checkbox from './Checkbox.vue'

defineProps<{
	title: string
	description?: string
	id: string
	sex: string
	phoneNumber: string
}>()

const completed = defineModel<boolean>({ default: false })
</script>

<template>
	<li class="task-card" :class="{ 'task-card--completed': completed }">
		<RouterLink
			:to="{ name: 'students', params: { id } }"
			class="task-card-link"
		>
			<div class="task-card__content">
				<h3 class="task-card__title">
					{{ title + ' ' + description }}
				</h3>
				<p class="task-card__description">
					{{ sex + ' ' + phoneNumber }}
				</p>
			</div>
		</RouterLink>
		<Checkbox v-model="completed" />
	</li>
</template>

<style scoped>
.task-card {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 16px;
	color: var(--color-text);
	background: linear-gradient(
		110deg,
		var(--glass-field),
		rgba(83, 65, 194, 0.15)
	);
	backdrop-filter: blur(12px);
	box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1);
	border-radius: 10px;
	transition: box-shadow 200ms ease;
}
.task-card-link {
	text-decoration: none;
}
.task-card__content {
	display: flex;
	flex-direction: column;
}
.task-card__title {
	font-weight: 600;
	margin: 0;
	color: var(--color-text);
}

.task-card__description {
	color: var(--color-muted);
	font-size: 0.9rem;
	line-height: 1.5;
	white-space: pre-wrap;
	overflow-wrap: anywhere;
	margin: 0;
}

.task-card--completed .task-card__title {
	color: var(--color-muted);
	text-decoration: line-through;
}
</style>
