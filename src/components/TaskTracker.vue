<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ completed: number; total: number }>()
const percentage = computed(() =>
	props.total > 0
		? Math.min(
				100,
				Math.max(0, Math.round((props.completed / props.total) * 100)),
			)
		: 0,
)
</script>

<template>
	<section class="tracker" aria-label="Прогресс выбора студентов">
		<div class="tracker__heading">
			<span>Выбрано студентов: {{ completed }} из {{ total }}</span>
			<span>{{ percentage }}%</span>
		</div>
		<div
			class="tracker__bar"
			role="progressbar"
			aria-label="Выбрано студентов"
			:aria-valuenow="percentage"
			aria-valuemin="0"
			aria-valuemax="100"
		>
			<div
				class="tracker__fill"
				:style="{ width: `${percentage}%` }"
			></div>
		</div>
	</section>
</template>

<style scoped>
.tracker {
	padding: 16px;
	color: var(--color-text);
	background: rgb(22 21 32 / 0.73);
	border-radius: 10px;
}
.tracker__heading {
	display: flex;
	justify-content: space-between;
	gap: 10px;
	margin-bottom: 10px;
}
.tracker__bar {
	height: 8px;
	overflow: hidden;
	border-radius: 10px;
	background: var(--glass-highlight);
}
.tracker__fill {
	height: 100%;
	border-radius: inherit;
	background: var(--color-focus);
	transition: width 200ms ease;
}
</style>
