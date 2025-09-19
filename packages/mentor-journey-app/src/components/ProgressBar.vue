<template>
	<div class="progress">
		<div class="progress__track">
			<div
				class="progress__value"
				:style="{ width: `${Math.round(clamped * 100)}%`, background: gradient }"
			></div>
		</div>
		<div class="progress__label">
			<slot> {{ Math.round(clamped * 100) }}% </slot>
		</div>
	</div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(defineProps<{ value: number; gradient?: string }>(), {
	gradient: 'linear-gradient(135deg, #38bdf8, #6366f1)',
});

const clamped = computed(() => Math.min(1, Math.max(0, props.value)));
const gradient = computed(() => props.gradient);
</script>

<style scoped>
.progress {
	display: grid;
	gap: 8px;
}

.progress__track {
	width: 100%;
	height: 10px;
	border-radius: 999px;
	background: rgba(148, 163, 184, 0.16);
	overflow: hidden;
}

.progress__value {
	height: 100%;
	border-radius: inherit;
	transition: width 0.3s ease;
}

.progress__label {
	font-size: 13px;
	color: rgba(226, 232, 240, 0.72);
}
</style>
