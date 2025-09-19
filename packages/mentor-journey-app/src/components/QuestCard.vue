<template>
	<article class="quest-card surface-card">
		<header class="quest-card__header">
			<div>
				<p class="quest-card__label">
					Missão {{ quest.status === 'completed' ? 'concluída' : 'ativa' }}
				</p>
				<h3 class="quest-card__title">{{ quest.title }}</h3>
			</div>
			<span class="quest-card__xp">{{ quest.xp }} XP</span>
		</header>

		<p class="quest-card__description">{{ quest.description }}</p>

		<div class="quest-card__focus">
			<span v-for="area in quest.focusAreas" :key="area" class="tag">{{ area }}</span>
			<span class="tag">Entrega até {{ formattedDueDate }}</span>
		</div>

		<ProgressBar :value="quest.progress / 100">
			<strong>{{ quest.progress }}%</strong> concluído
		</ProgressBar>

		<ul class="quest-card__milestones">
			<li v-for="milestone in quest.milestones" :key="milestone.id">
				<label class="quest-card__milestone">
					<input
						:checked="milestone.completed"
						:disabled="quest.status === 'completed'"
						type="checkbox"
						@change="$emit('toggle-milestone', milestone.id)"
					/>
					<span>{{ milestone.label }}</span>
				</label>
			</li>
		</ul>

		<footer class="quest-card__footer">
			<button
				v-if="quest.status !== 'completed'"
				class="button"
				type="button"
				@click="$emit('complete')"
			>
				Concluir missão agora
			</button>
			<span v-else class="quest-card__completed">🎉 Missão desbloqueada!</span>
		</footer>
	</article>
</template>

<script setup lang="ts">
import { computed } from 'vue';

import type { Quest } from '../stores/journeyStore';
import ProgressBar from './ProgressBar.vue';

const props = defineProps<{ quest: Quest }>();

type Emits = {
	(event: 'complete'): void;
	(event: 'toggle-milestone', milestoneId: number): void;
};

defineEmits<Emits>();

const formattedDueDate = computed(() =>
	new Date(props.quest.dueDate).toLocaleDateString('pt-BR', {
		day: '2-digit',
		month: 'short',
	}),
);
</script>

<style scoped>
.quest-card {
	display: grid;
	gap: 16px;
}

.quest-card__header {
	display: flex;
	align-items: flex-start;
	justify-content: space-between;
	gap: 16px;
}

.quest-card__label {
	font-size: 13px;
	letter-spacing: 0.05em;
	text-transform: uppercase;
	color: rgba(148, 163, 184, 0.75);
}

.quest-card__title {
	font-size: 20px;
	font-weight: 700;
	color: #f8fafc;
	margin-top: 4px;
}

.quest-card__xp {
	font-weight: 700;
	background: rgba(250, 204, 21, 0.2);
	color: #facc15;
	padding: 6px 12px;
	border-radius: 999px;
}

.quest-card__description {
	font-size: 15px;
	line-height: 1.6;
}

.quest-card__focus {
	display: flex;
	flex-wrap: wrap;
	gap: 8px;
}

.quest-card__milestones {
	list-style: none;
	padding: 0;
	margin: 0;
	display: grid;
	gap: 10px;
}

.quest-card__milestone {
	display: grid;
	grid-template-columns: auto 1fr;
	gap: 10px;
	align-items: center;
	padding: 10px 12px;
	border-radius: 12px;
	background: rgba(148, 163, 184, 0.08);
	font-size: 14px;
}

.quest-card__milestone input {
	width: 16px;
	height: 16px;
	accent-color: #38bdf8;
}

.quest-card__footer {
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.quest-card__completed {
	font-weight: 600;
	color: #4ade80;
}
</style>
