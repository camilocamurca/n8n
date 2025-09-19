<template>
	<div class="app-shell">
		<AppHeader />
		<main class="app-shell__content">
			<RouterView />
		</main>
	</div>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router';

import AppHeader from './components/AppHeader.vue';
</script>

<style scoped>
.app-shell {
	min-height: 100vh;
	display: grid;
	grid-template-rows: auto 1fr;
	background: radial-gradient(circle at top, rgba(64, 132, 255, 0.12), transparent 55%),
		radial-gradient(circle at bottom, rgba(132, 71, 255, 0.1), transparent 50%), #0f172a;
	color: #f8fafc;
}

.app-shell__content {
	width: min(1180px, 100%);
	margin: 0 auto;
	padding: 32px 24px 48px;
}

@media (max-width: 960px) {
	.app-shell__content {
		padding: 24px 16px 32px;
	}
}
</style>
