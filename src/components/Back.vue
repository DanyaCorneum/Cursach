<script setup lang="ts">
import Button from '@/components/Button.vue'
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
	<Button type="button" @click="router.push({ name: 'home' })"
		>Назад ←</Button
	>
</template>

<style scoped></style>
