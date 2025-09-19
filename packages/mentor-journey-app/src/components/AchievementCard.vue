<template>
	<article class="achievement surface-card">
		<header class="achievement__header">
			<span class="achievement__icon">{{ achievement.icon }}</span>
			<div>
				<p class="achievement__category">{{ categoryLabel }}</p>
				<h3 class="achievement__title">{{ achievement.title }}</h3>
			</div>
			<span class="achievement__xp">+{{ achievement.xp }} XP</span>
		</header>

		<p class="achievement__description">{{ achievement.description }}</p>
		<p class="achievement__date">Desbloqueado em {{ unlockedAt }}</p>
	</article>
</template>

<script setup lang="ts">
import { computed } from 'vue';

import type { Achievement } from '../stores/journeyStore';

const props = defineProps<{ achievement: Achievement }>();

const categoryLabel = computed(() => {
	switch (props.achievement.category) {
		case 'consistencia':
			return 'Ritual de consistência';
		case 'impacto':
			return 'Impacto na rede';
		case 'lideranca':
			return 'Liderança em evolução';
		default:
			return 'Celebração especial';
	}
});

const unlockedAt = computed(() =>
	new Date(props.achievement.unlockedAt).toLocaleDateString('pt-BR', {
		day: '2-digit',
		month: 'long',
	}),
);
</script>

<style scoped>
.achievement {
	display: grid;
	gap: 14px;
	border-left: 4px solid rgba(56, 189, 248, 0.4);
}

.achievement__header {
	display: grid;
	grid-template-columns: auto 1fr auto;
	gap: 16px;
	align-items: center;
}

.achievement__icon {
	font-size: 28px;
	filter: drop-shadow(0 6px 14px rgba(250, 204, 21, 0.35));
}

.achievement__category {
	font-size: 12px;
	text-transform: uppercase;
	letter-spacing: 0.06em;
	color: rgba(148, 163, 184, 0.7);
}

.achievement__title {
	font-size: 18px;
	font-weight: 700;
	color: #f8fafc;
	margin-top: 4px;
}

.achievement__xp {
	font-weight: 700;
	color: #38bdf8;
}

.achievement__description {
	font-size: 14px;
	line-height: 1.5;
}

.achievement__date {
	font-size: 12px;
	color: rgba(148, 163, 184, 0.8);
	text-transform: uppercase;
}
</style>
