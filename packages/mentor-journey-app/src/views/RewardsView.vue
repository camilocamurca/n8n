<template>
	<div class="rewards">
		<section class="surface-card">
			<div class="rewards__header">
				<div>
					<h1>Conquistas & recompensas</h1>
					<p>
						Monitore badges liberados, momentos marcantes e próximos recursos sugeridos pelo mentor.
					</p>
				</div>
			</div>

			<div class="rewards__achievements card-grid card-grid--two">
				<AchievementCard
					v-for="achievement in unlockedAchievements"
					:key="achievement.id"
					:achievement="achievement"
				/>
			</div>
		</section>

		<section class="surface-card">
			<h2>Linha do tempo da evolução</h2>
			<ul class="rewards__timeline">
				<li v-for="event in journeyTimeline" :key="event.id">
					<div class="rewards__timeline-icon">{{ event.icon }}</div>
					<div>
						<p class="rewards__timeline-date">{{ formatDate(event.date) }}</p>
						<h3>{{ event.title }}</h3>
						<p>{{ event.description }}</p>
					</div>
				</li>
			</ul>
		</section>

		<section class="surface-card">
			<h2>Reflexões potentes</h2>
			<p class="rewards__section-subtitle">
				Celebrar aprendizados é parte do jogo. Revise insights recentes para reforçar avanços.
			</p>
			<div class="rewards__reflections">
				<article v-for="reflection in reflections" :key="reflection.id" class="rewards__reflection">
					<header>
						<span class="badge">Semana {{ reflection.week }}</span>
						<span class="rewards__reflection-date">{{ formatDate(reflection.createdAt) }}</span>
					</header>
					<p><strong>Highlight:</strong> {{ reflection.highlight }}</p>
					<p><strong>Desafio:</strong> {{ reflection.challenge }}</p>
					<p><strong>Próximo foco:</strong> {{ reflection.nextFocus }}</p>
				</article>
			</div>
		</section>

		<section class="surface-card surface-card--accent">
			<h2>Próximas recompensas sugeridas</h2>
			<div class="rewards__resources">
				<article
					v-for="resource in recommendedResources"
					:key="resource.id"
					class="rewards__resource"
				>
					<header>
						<h3>{{ resource.title }}</h3>
						<span class="badge">{{ resource.format }}</span>
					</header>
					<p>{{ resource.description }}</p>
					<p class="rewards__resource-tags">Sugestões: {{ resource.suggestedFor.join(', ') }}</p>
				</article>
			</div>
		</section>
	</div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';

import AchievementCard from '../components/AchievementCard.vue';
import { useJourneyStore } from '../stores/journeyStore';

const journey = useJourneyStore();

const { unlockedAchievements, journeyTimeline, reflections, recommendedResources } =
	storeToRefs(journey);

const formatDate = (iso: string) =>
	new Date(iso).toLocaleDateString('pt-BR', {
		day: '2-digit',
		month: 'short',
	});
</script>

<style scoped>
.rewards {
	display: grid;
	gap: 32px;
}

.rewards__header {
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.rewards__achievements {
	margin-top: 24px;
}

.rewards__timeline {
	list-style: none;
	margin: 24px 0 0;
	padding: 0;
	display: grid;
	gap: 18px;
}

.rewards__timeline li {
	display: grid;
	grid-template-columns: auto 1fr;
	gap: 16px;
	align-items: flex-start;
	padding: 16px 18px;
	border-radius: 18px;
	background: rgba(148, 163, 184, 0.08);
}

.rewards__timeline-icon {
	font-size: 24px;
}

.rewards__timeline-date {
	font-size: 12px;
	text-transform: uppercase;
	letter-spacing: 0.05em;
	color: rgba(148, 163, 184, 0.8);
}

.rewards__section-subtitle {
	margin-top: 6px;
	font-size: 14px;
}

.rewards__reflections {
	display: grid;
	gap: 16px;
	margin-top: 24px;
}

.rewards__reflection {
	background: rgba(15, 23, 42, 0.72);
	border-radius: 18px;
	padding: 18px;
	border: 1px solid rgba(148, 163, 184, 0.14);
	display: grid;
	gap: 10px;
	font-size: 14px;
}

.rewards__reflection header {
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.rewards__reflection-date {
	font-size: 12px;
	text-transform: uppercase;
	color: rgba(148, 163, 184, 0.8);
}

.rewards__resources {
	display: grid;
	gap: 18px;
	margin-top: 24px;
}

.rewards__resource {
	background: rgba(226, 232, 240, 0.12);
	padding: 18px;
	border-radius: 18px;
	color: #0f172a;
	display: grid;
	gap: 12px;
}

.rewards__resource h3 {
	margin: 0;
}

.rewards__resource-tags {
	font-size: 13px;
	color: rgba(15, 23, 42, 0.72);
}
</style>
