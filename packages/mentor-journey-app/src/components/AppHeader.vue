<template>
	<header class="app-header">
		<RouterLink to="/dashboard" class="app-header__brand">
			<span class="app-header__logo">🌟</span>
			<div>
				<p class="app-header__title">Mentoria XP</p>
				<p class="app-header__subtitle">Sua jornada gamificada de evolução</p>
			</div>
		</RouterLink>

		<nav class="app-header__nav">
			<RouterLink
				v-for="link in links"
				:key="link.to"
				:to="link.to"
				class="app-header__nav-link"
				active-class="app-header__nav-link--active"
			>
				<span class="app-header__nav-icon">{{ link.icon }}</span>
				{{ link.label }}
			</RouterLink>
		</nav>
	</header>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';

type HeaderLink = {
	to: string;
	label: string;
	icon: string;
};

const links: HeaderLink[] = [
	{ to: '/dashboard', label: 'Painel', icon: '🏁' },
	{ to: '/encontros', label: 'Encontros', icon: '🗓️' },
	{ to: '/missoes', label: 'Missões', icon: '🧭' },
	{ to: '/recompensas', label: 'Recompensas', icon: '🎖️' },
	{ to: '/insights', label: 'Insights', icon: '📊' },
];
</script>

<style scoped>
.app-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 24px;
	padding: 24px 24px 12px;
	backdrop-filter: blur(12px);
	position: sticky;
	top: 0;
	z-index: 20;
}

.app-header__brand {
	display: flex;
	align-items: center;
	gap: 16px;
	text-decoration: none;
}

.app-header__logo {
	font-size: 28px;
	filter: drop-shadow(0 0 12px rgba(250, 204, 21, 0.6));
}

.app-header__title {
	font-size: 20px;
	font-weight: 700;
	color: #e2e8f0;
	margin: 0;
}

.app-header__subtitle {
	font-size: 13px;
	color: rgba(226, 232, 240, 0.7);
	margin: 2px 0 0;
}

.app-header__nav {
	display: flex;
	align-items: center;
	gap: 12px;
	background: rgba(15, 23, 42, 0.6);
	padding: 6px;
	border-radius: 999px;
	border: 1px solid rgba(148, 163, 184, 0.16);
}

.app-header__nav-link {
	display: inline-flex;
	align-items: center;
	gap: 8px;
	padding: 10px 18px;
	border-radius: 999px;
	color: rgba(226, 232, 240, 0.85);
	font-weight: 500;
	text-decoration: none;
	transition: all 0.2s ease;
}

.app-header__nav-link:hover {
	background: rgba(148, 163, 184, 0.12);
	color: #f8fafc;
}

.app-header__nav-link--active {
	background: linear-gradient(135deg, rgba(99, 102, 241, 0.85), rgba(14, 165, 233, 0.85));
	color: #0f172a;
	box-shadow: 0 10px 25px rgba(59, 130, 246, 0.22);
}

.app-header__nav-icon {
	font-size: 16px;
}

@media (max-width: 960px) {
	.app-header {
		flex-direction: column;
		align-items: flex-start;
		padding: 16px 16px 8px;
	}

	.app-header__nav {
		width: 100%;
		overflow-x: auto;
		justify-content: flex-start;
	}
}
</style>
