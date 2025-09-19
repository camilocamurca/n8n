<template>
	<article class="stat-card surface-card" :class="{ 'surface-card--accent': accent }">
		<header class="stat-card__header">
			<span class="stat-card__icon">{{ icon }}</span>
			<div>
				<p class="stat-card__label">{{ label }}</p>
				<h3 class="stat-card__value">{{ value }}</h3>
			</div>
		</header>
		<p class="stat-card__description">
			<slot />
		</p>
	</article>
</template>

<script setup lang="ts">
const props = withDefaults(
	defineProps<{
		label: string;
		value: string;
		icon: string;
		accent?: boolean;
	}>(),
	{ accent: false },
);

const { label, value, icon, accent } = props;
</script>

<style scoped>
.stat-card {
	display: grid;
	gap: 12px;
}

.stat-card__header {
	display: flex;
	gap: 16px;
	align-items: center;
}

.stat-card__icon {
	font-size: 28px;
}

.stat-card__label {
	font-size: 12px;
	letter-spacing: 0.06em;
	text-transform: uppercase;
	color: rgba(148, 163, 184, 0.72);
}

.surface-card--accent .stat-card__label {
	color: rgba(15, 23, 42, 0.72);
}

.stat-card__value {
	font-size: 28px;
	font-weight: 700;
	color: #f8fafc;
	margin: 0;
}

.surface-card--accent .stat-card__value {
	color: #0f172a;
}

.stat-card__description {
	font-size: 14px;
	line-height: 1.5;
}

.surface-card--accent .stat-card__description {
	color: rgba(15, 23, 42, 0.75);
}
</style>
