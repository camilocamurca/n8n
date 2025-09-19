<template>
	<article class="meeting-card surface-card">
		<header class="meeting-card__header">
			<div>
				<p class="meeting-card__label">Mentoria com {{ meeting.mentor }}</p>
				<h3 class="meeting-card__title">{{ meeting.title }}</h3>
			</div>
			<span class="meeting-card__xp">+{{ meeting.xpReward }} XP</span>
		</header>

		<p class="meeting-card__meta">
			<span>{{ formattedDate }}</span>
			<span>•</span>
			<span>{{ meeting.location }}</span>
		</p>

		<div class="meeting-card__focus">
			<span v-for="area in meeting.focusAreas" :key="area" class="tag">{{ area }}</span>
		</div>

		<p v-if="meeting.notes" class="meeting-card__notes">{{ meeting.notes }}</p>

		<footer class="meeting-card__footer">
			<div class="meeting-card__status" :class="`meeting-card__status--${meeting.status}`">
				<span v-if="meeting.status === 'completed'">✅ Concluído</span>
				<span v-else-if="meeting.status === 'missed'">⚠️ Reagendar</span>
				<span v-else>🗓️ Programado</span>
			</div>

			<div class="meeting-card__actions">
				<button
					v-if="meeting.status !== 'completed'"
					class="button"
					type="button"
					@click="$emit('complete', meeting.id)"
				>
					Marcar como concluído
				</button>
				<button
					v-else
					class="button button--ghost"
					type="button"
					@click="$emit('reopen', meeting.id)"
				>
					Reabrir encontro
				</button>
			</div>
		</footer>
	</article>
</template>

<script setup lang="ts">
import { computed } from 'vue';

import type { Meeting } from '../stores/journeyStore';

const props = defineProps<{ meeting: Meeting }>();

type Emits = {
	(event: 'complete', id: number): void;
	(event: 'reopen', id: number): void;
};

defineEmits<Emits>();

const formattedDate = computed(() =>
	new Date(props.meeting.date).toLocaleString('pt-BR', {
		weekday: 'short',
		day: '2-digit',
		month: 'short',
		hour: '2-digit',
		minute: '2-digit',
	}),
);
</script>

<style scoped>
.meeting-card {
	display: grid;
	gap: 16px;
}

.meeting-card__header {
	display: flex;
	align-items: flex-start;
	justify-content: space-between;
	gap: 16px;
}

.meeting-card__label {
	font-size: 13px;
	color: rgba(148, 163, 184, 0.75);
	font-weight: 600;
	letter-spacing: 0.05em;
	text-transform: uppercase;
}

.meeting-card__title {
	font-size: 20px;
	font-weight: 700;
	color: #f8fafc;
	margin-top: 4px;
}

.meeting-card__xp {
	font-weight: 700;
	background: rgba(56, 189, 248, 0.2);
	color: #38bdf8;
	padding: 6px 12px;
	border-radius: 999px;
}

.meeting-card__meta {
	display: flex;
	gap: 6px;
	font-size: 14px;
	color: rgba(148, 163, 184, 0.85);
}

.meeting-card__focus {
	display: flex;
	flex-wrap: wrap;
	gap: 8px;
}

.meeting-card__notes {
	font-size: 14px;
	line-height: 1.5;
}

.meeting-card__footer {
	display: flex;
	flex-wrap: wrap;
	gap: 16px;
	align-items: center;
	justify-content: space-between;
}

.meeting-card__status {
	font-weight: 600;
	font-size: 14px;
}

.meeting-card__status--scheduled {
	color: #38bdf8;
}

.meeting-card__status--completed {
	color: #4ade80;
}

.meeting-card__status--missed {
	color: #f97316;
}

.meeting-card__actions {
	display: flex;
	gap: 12px;
}

@media (max-width: 720px) {
	.meeting-card__footer {
		flex-direction: column;
		align-items: stretch;
	}

	.meeting-card__actions {
		flex-direction: column;
	}
}
</style>
