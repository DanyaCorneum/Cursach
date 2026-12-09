<script setup lang="ts">
</script>

<template>
	<div class="app">
		<RouterView></RouterView>
	</div>
</template>

<style scoped>
.app {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
	position: relative;
	isolation: isolate;
	overflow: hidden;
	background:
		radial-gradient(ellipse at 20% 15%, #39304e, transparent 48%),
		radial-gradient(ellipse at 85% 85%, #282546, transparent 45%), #17171e;
	min-height: 100vh;
	padding: 32px 16px;
}
.app::before,
.app::after {
	content: '';
	position: fixed;
	z-index: -1;
	width: 55vmax;
	height: 55vmax;
	border-radius: 50%;
	filter: blur(60px);
	pointer-events: none;
	opacity: 0.45;
	will-change: transform;
}
.app::before {
	top: -25vmax;
	left: -15vmax;
	background: radial-gradient(circle, #7655bb 0%, transparent 65%);
	animation: drift-one 22s ease-in-out infinite alternate;
}
.app::after {
	right: -20vmax;
	bottom: -30vmax;
	background: radial-gradient(circle, #4a54aa 0%, transparent 65%);
	animation: drift-two 27s ease-in-out infinite alternate;
}
@keyframes drift-one {
	to {
		transform: translate(35vw, 35vh) scale(1.2);
	}
}
@keyframes drift-two {
	to {
		transform: translate(-35vw, -30vh) scale(1.15);
	}
}
@media (prefers-reduced-motion: reduce) {
	.app::before,
	.app::after {
		animation: none;
	}
}
</style>
