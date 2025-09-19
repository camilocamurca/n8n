<template>
	<div class="trend">
		<div v-for="item in normalized" :key="item.label" class="trend__column">
			<div class="trend__bar" :style="{ height: `${item.height}%` }">
				<span class="trend__value">{{ item.value }} XP</span>
			</div>
			<span class="trend__label">{{ item.label }}</span>
		</div>
	</div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{ data: { label: string; xp: number }[] }>();

const normalized = computed(() => {
	if (!props.data.length) {
		return [];
	}
	const max = Math.max(...props.data.map((entry) => entry.xp), 1);
	return props.data.map((entry) => ({
		label: entry.label,
		value: entry.xp,
		height: Math.max(6, Math.round((entry.xp / max) * 100)),
	}));
});
</script>

<style scoped>
.trend {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(60px, 1fr));
	gap: 18px;
	align-items: end;
}

.trend__column {
	display: grid;
	gap: 12px;
	justify-items: center;
}

.trend__bar {
	width: 100%;
	background: linear-gradient(180deg, rgba(56, 189, 248, 0.85), rgba(79, 70, 229, 0.9));
	border-radius: 12px 12px 4px 4px;
	position: relative;
	min-height: 40px;
	display: flex;
	align-items: flex-end;
	justify-content: center;
	padding-bottom: 8px;
	box-shadow: 0 10px 20px rgba(14, 165, 233, 0.25);
}

.trend__value {
	font-size: 12px;
	font-weight: 600;
	color: #0f172a;
	background: rgba(226, 232, 240, 0.82);
	padding: 3px 8px;
	border-radius: 999px;
}

.trend__label {
	font-size: 12px;
	text-transform: uppercase;
	letter-spacing: 0.05em;
	color: rgba(148, 163, 184, 0.9);
}
</style>
