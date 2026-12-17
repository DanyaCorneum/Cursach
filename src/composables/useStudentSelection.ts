import { computed, type Ref } from 'vue'
import type { TaskTrackerProps } from '@/types/ComponentProps'

export function useStudentSelection(selected: Ref<string[]>) {
	function setSelected(id: string, checked: boolean) {
		selected.value = checked
			? [...selected.value, id]
			: selected.value.filter((item) => item !== id)
	}

	return { setSelected }
}

export function useSelectionProgress(counts: TaskTrackerProps) {
	const percentage = computed(() =>
		counts.total > 0
			? Math.min(100, Math.max(0, Math.round((counts.completed / counts.total) * 100)))
			: 0,
	)

	return { percentage }
}
