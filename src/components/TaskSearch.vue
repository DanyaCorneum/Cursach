<script setup lang="ts">
import Input from '@/components/Input.vue'
const model = defineModel<string>({ default: '' })
</script>

<template>
	<Input class="search" icon="geo" v-model="model"></Input>
</template>

<style scoped></style>
