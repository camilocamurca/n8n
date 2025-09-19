<template>
	<div class="quests">
		<section class="surface-card">
			<div class="quests__header">
				<div>
					<h1>Missões estratégicas</h1>
					<p>
						Transforme metas em desafios gamificados e acompanhe progresso com feedback do mentor.
					</p>
				</div>
				<p class="quests__next-unlock" v-if="lockedQuests.length">
					🔒 Nova missão libera ao concluir {{ lockedQuests[0].title }}.
				</p>
			</div>

			<div class="quests__grid">
				<TransitionGroup name="fade" tag="div" class="quests__list">
					<QuestCard
						v-for="quest in activeQuests"
						:key="quest.id"
						:quest="quest"
						@complete="completeQuest(quest.id)"
						@toggle-milestone="(milestoneId) => toggleMilestone(quest.id, milestoneId)"
					/>
				</TransitionGroup>
				<p v-if="!activeQuests.length" class="quests__empty">
					Nenhuma missão ativa. Conclua um encontro para liberar novas missões.
				</p>
			</div>
		</section>

		<section class="surface-card">
			<h2>Mini missões do ciclo atual</h2>
			<p class="quests__section-subtitle">
				Pequenos rituais geram constância e liberam XP extra semanal.
			</p>
			<ul class="quests__missions">
				<li
					v-for="mission in missions"
					:key="mission.id"
					:class="{ 'quests__missions-item--done': mission.completed }"
				>
					<label>
						<input
							:checked="mission.completed"
							type="checkbox"
							@change="toggleMissionCompletion(mission.id)"
						/>
						<div>
							<strong>{{ mission.title }}</strong>
							<p>{{ mission.description }}</p>
						</div>
					</label>
					<span class="badge">{{ mission.xp }} XP</span>
				</li>
			</ul>
		</section>

		<section class="surface-card">
			<div class="quests__section-header">
				<div>
					<h2>Jornadas liberadas</h2>
					<p class="quests__section-subtitle">
						Visualize sua evolução nas macro etapas da mentoria.
					</p>
				</div>
			</div>
			<div class="quests__stages">
				<article
					v-for="stage in stages"
					:key="stage.id"
					class="quests__stage"
					:class="`quests__stage--${stage.status}`"
				>
					<header>
						<div>
							<p class="quests__stage-status">{{ stageStatusLabel(stage.status) }}</p>
							<h3>{{ stage.title }}</h3>
						</div>
						<span class="badge">Meta: {{ stage.xpTarget }} XP</span>
					</header>
					<p>{{ stage.description }}</p>
					<ul>
						<li v-for="task in stage.tasks" :key="task.id">
							<span v-if="task.completed">✅</span>
							<span v-else>⬜</span>
							{{ task.label }}
						</li>
					</ul>
				</article>
			</div>
		</section>
	</div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { storeToRefs } from 'pinia';

import QuestCard from '../components/QuestCard.vue';
import { useJourneyStore } from '../stores/journeyStore';

const journey = useJourneyStore();

const { quests, activeQuests, missions, stages } = storeToRefs(journey);
const { updateQuestProgress, toggleMilestone, toggleMissionCompletion } = journey;

const lockedQuests = computed(() => quests.value.filter((quest) => quest.status === 'locked'));

const completeQuest = (questId: number) => {
	updateQuestProgress(questId, 100);
};

const stageStatusLabel = (status: (typeof stages.value)[number]['status']) => {
	switch (status) {
		case 'concluida':
			return 'Etapa concluída';
		case 'em-andamento':
			return 'Em andamento';
		case 'planejada':
			return 'Na fila';
		default:
			return 'Etapa';
	}
};
</script>

<style scoped>
.quests {
	display: grid;
	gap: 32px;
}

.quests__header {
	display: flex;
	flex-wrap: wrap;
	gap: 16px;
	justify-content: space-between;
}

.quests__next-unlock {
	font-size: 14px;
	color: rgba(250, 204, 21, 0.85);
}

.quests__grid {
	margin-top: 24px;
}

.quests__list {
	display: grid;
	gap: 18px;
}

.quests__empty {
	font-size: 14px;
	color: rgba(148, 163, 184, 0.8);
}

.quests__missions {
	list-style: none;
	padding: 0;
	margin: 24px 0 0;
	display: grid;
	gap: 16px;
}

.quests__missions li {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 16px;
	background: rgba(148, 163, 184, 0.08);
	padding: 14px 16px;
	border-radius: 16px;
	transition: background 0.2s ease;
}

.quests__missions li label {
	display: flex;
	gap: 12px;
	align-items: center;
	flex: 1;
}

.quests__missions li strong {
	display: block;
	font-size: 15px;
}

.quests__missions li input {
	width: 18px;
	height: 18px;
	accent-color: #4ade80;
}

.quests__missions-item--done {
	background: rgba(74, 222, 128, 0.14);
}

.quests__section-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	gap: 16px;
}

.quests__section-subtitle {
	margin-top: 6px;
	font-size: 14px;
}

.quests__stages {
	margin-top: 24px;
	display: grid;
	gap: 16px;
}

@media (min-width: 960px) {
	.quests__stages {
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}
}

.quests__stage {
	border-radius: 18px;
	padding: 20px;
	background: rgba(15, 23, 42, 0.72);
	border: 1px solid rgba(148, 163, 184, 0.14);
	display: grid;
	gap: 12px;
}

.quests__stage header {
	display: flex;
	justify-content: space-between;
	align-items: flex-start;
	gap: 16px;
}

.quests__stage h3 {
	margin: 4px 0 0;
}

.quests__stage ul {
	list-style: none;
	padding: 0;
	margin: 0;
	display: grid;
	gap: 8px;
	font-size: 14px;
}

.quests__stage-status {
	font-size: 12px;
	text-transform: uppercase;
	letter-spacing: 0.05em;
	color: rgba(148, 163, 184, 0.75);
}

.quests__stage--concluida {
	border-color: rgba(74, 222, 128, 0.45);
}

.quests__stage--em-andamento {
	border-color: rgba(56, 189, 248, 0.4);
}

.quests__stage--planejada {
	border-color: rgba(148, 163, 184, 0.2);
}
</style>
