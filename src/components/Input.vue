<script setup lang="ts">
import { computed } from 'vue'
import type { InputProps } from '@/types/ComponentProps'

defineOptions({ inheritAttrs: false })
const props = defineProps<InputProps>()
import iconperson from 'bootstrap-icons/icons/person.svg?raw'
import iconperson_vcard from 'bootstrap-icons/icons/person-vcard.svg?raw'
import icongender_ambiguous from 'bootstrap-icons/icons/gender-ambiguous.svg?raw'
import iconglobe from 'bootstrap-icons/icons/globe.svg?raw'
import iconarrows_vertical from 'bootstrap-icons/icons/arrows-vertical.svg?raw'
import iconspeedometer from 'bootstrap-icons/icons/speedometer.svg?raw'
import iconcalendar_event from 'bootstrap-icons/icons/calendar-event.svg?raw'
import icontelephone from 'bootstrap-icons/icons/telephone.svg?raw'
import iconbuilding from 'bootstrap-icons/icons/building.svg?raw'
import iconpeople from 'bootstrap-icons/icons/people.svg?raw'
import iconenvelope from 'bootstrap-icons/icons/envelope.svg?raw'
import icongeo from 'bootstrap-icons/icons/geo.svg?raw'
import iconbuildings from 'bootstrap-icons/icons/buildings.svg?raw'
import iconsignpost from 'bootstrap-icons/icons/signpost.svg?raw'
import iconhouse from 'bootstrap-icons/icons/house.svg?raw'
import icondoor_open from 'bootstrap-icons/icons/door-open.svg?raw'
const icons: Record<string, string> = { 'person': iconperson, 'person-vcard': iconperson_vcard, 'gender-ambiguous': icongender_ambiguous, 'globe': iconglobe, 'arrows-vertical': iconarrows_vertical, 'speedometer': iconspeedometer, 'calendar-event': iconcalendar_event, 'telephone': icontelephone, 'building': iconbuilding, 'people': iconpeople, 'envelope': iconenvelope, 'geo': icongeo, 'buildings': iconbuildings, 'signpost': iconsignpost, 'house': iconhouse, 'door-open': icondoor_open }
const iconSvg = computed(() => props.icon ? icons[props.icon] : undefined)
const model = defineModel<string>({ default: '' })
</script>

<template>
	<span class="input-wrapper"><span v-if="iconSvg" class="input-icon" aria-hidden="true" v-html="iconSvg"></span><input v-model="model" v-bind="$attrs" class="input" :class="{ 'input--icon': icon }" /></span>
</template>

<style scoped>
.input-wrapper { position: relative; display: block; min-width: 0; }
.input-icon { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--color-placeholder); pointer-events: none; }
.input-icon :deep(svg) { display: block; width: 16px; height: 16px; }
.input--icon { padding-left: 38px !important; }
.input {
	width: 100%;
	padding: 8px 12px;
	color: var(--color-text);
	background: var(--glass-field);
	box-shadow: inset 0 1px 0 var(--glass-highlight);
	border: 0;
	border-radius: 8px;
	transition:
		background-color 200ms ease,
		box-shadow 200ms ease;
}

.input::placeholder {
	color: var(--color-placeholder);
}

.input:hover {
	background: var(--glass-field-hover);
}

.input:focus-visible {
	outline: 2px solid var(--color-focus);
	outline-offset: 2px;
	box-shadow: 0 0 12px var(--color-focus-glow);
}
</style>
