<template>
	<div class="insights">
		<section class="surface-card">
			<div class="insights__header">
				<div>
					<h1>Insights da jornada</h1>
					<p>
						Visualize padrões de progresso, equilíbrio de focos e recomendações inteligentes para o
						próximo ciclo.
					</p>
				</div>
			</div>

			<div class="insights__stats card-grid card-grid--three">
				<StatCard icon="⭐" label="Total de XP" :value="`${totalXp} pontos`">
					Você está no nível {{ level }} com média de {{ xpVelocity }} XP/mês nos últimos ciclos.
				</StatCard>
				<StatCard icon="📈" label="Taxa de conclusão" :value="`${meetingCompletionRate}%`">
					{{ completedMeetings.length }} de {{ meetings.length }} encontros foram concluídos com
					registro de aprendizado.
				</StatCard>
				<StatCard icon="🎯" label="Missões finalizadas" :value="`${missionCompletionRate}%`">
					{{ missionsCompleted }} de {{ missions.length }} mini missões concluídas nesta semana.
				</StatCard>
			</div>
		</section>

		<section class="surface-card">
			<h2>Evolução de XP</h2>
			<p class="insights__section-subtitle">
				Comparativo mensal mostrando o ritmo de crescimento. Última variação: {{ xpTrendLabel }}.
			</p>
			<XPTrendChart :data="xpHistory" />
		</section>

		<section class="surface-card">
			<div class="insights__section-header">
				<div>
					<h2>Balanceamento de focos</h2>
					<p class="insights__section-subtitle">
						Combine encontros, missões e hábitos para manter o ciclo equilibrado.
					</p>
				</div>
			</div>
			<div class="insights__focus-grid">
				<article v-for="focus in focusStats" :key="focus.area" class="insights__focus">
					<header>
						<h3>{{ focus.area }}</h3>
						<span class="badge">{{ focus.xp }} XP</span>
					</header>
					<p>{{ focus.completed }} entregas concluídas · {{ focus.upcoming }} ações futuras</p>
				</article>
			</div>
		</section>

		<section class="surface-card">
			<h2>Recomendações inteligentes</h2>
			<ul class="insights__recommendations">
				<li v-for="(tip, index) in recommendations" :key="index">{{ tip }}</li>
			</ul>
		</section>

		<section class="surface-card">
			<h2>Radar de hábitos gamificados</h2>
			<table class="table">
				<thead>
					<tr>
						<th>Missão</th>
						<th>Categoria</th>
						<th>Status</th>
						<th>XP</th>
					</tr>
				</thead>
				<tbody>
					<tr v-for="mission in missions" :key="mission.id">
						<td>{{ mission.title }}</td>
						<td>{{ mission.category }}</td>
						<td>{{ mission.completed ? 'Concluída' : 'Em aberto' }}</td>
						<td>{{ mission.xp }} XP</td>
					</tr>
				</tbody>
			</table>
		</section>
	</div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { storeToRefs } from 'pinia';

import StatCard from '../components/StatCard.vue';
import XPTrendChart from '../components/XPTrendChart.vue';
import { useJourneyStore } from '../stores/journeyStore';

const journey = useJourneyStore();

const {
	totalXp,
	level,
	xpHistory,
	meetings,
	completedMeetings,
	missions,
	focusStats,
	upcomingMeetings,
	readinessScore,
	growthStreak,
} = storeToRefs(journey);

const missionCompletionRate = computed(() => {
	if (!missions.value.length) return 0;
	const done = missions.value.filter((mission) => mission.completed).length;
	return Math.round((done / missions.value.length) * 100);
});

const missionsCompleted = computed(
	() => missions.value.filter((mission) => mission.completed).length,
);

const xpVelocity = computed(() => {
	if (!xpHistory.value.length) return 0;
	const lastPeriods = xpHistory.value.slice(-3);
	const total = lastPeriods.reduce((sum, entry) => sum + entry.xp, 0);
	return Math.round(total / lastPeriods.length);
});

const meetingCompletionRate = computed(() => {
	if (!meetings.value.length) return 0;
	return Math.round((completedMeetings.value.length / meetings.value.length) * 100);
});

const xpTrendLabel = computed(() => {
	if (xpHistory.value.length < 2) return '–';
	const current = xpHistory.value[xpHistory.value.length - 1].xp;
	const previous = xpHistory.value[xpHistory.value.length - 2].xp;
	const diff = current - previous;
	if (diff === 0) return 'estável';
	return diff > 0 ? `+${diff} XP desde o mês anterior` : `${diff} XP desde o mês anterior`;
});

const recommendations = computed(() => {
	const tips: string[] = [];
	const focusToNurture = focusStats.value.find((focus) => focus.upcoming > focus.completed);
	if (focusToNurture) {
		tips.push(
			`Transforme pelo menos uma ação de ${focusToNurture.area} em resultado tangível nesta semana.`,
		);
	}
	const upcoming = upcomingMeetings.value[0];
	if (upcoming) {
		tips.push(
			`Prepare um mini relatório pré-encontro com ${upcoming.mentor} para potencializar os ${upcoming.xpReward} XP.`,
		);
	}
	if (growthStreak.value < 5) {
		tips.push(
			'Consolide o hábito de reflexão diária para ampliar sua streak e desbloquear novas conquistas.',
		);
	}
	if (readinessScore.value >= 70) {
		tips.push(
			'Você está pronto(a) para avançar para desafios de impacto sistêmico — alinhe com seu mentor o próximo experimento.',
		);
	}
	return tips;
});
</script>

<style scoped>
.insights {
	display: grid;
	gap: 32px;
}

.insights__header {
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.insights__stats {
	margin-top: 24px;
}

.insights__section-subtitle {
	margin-top: 6px;
	font-size: 14px;
}

.insights__section-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	gap: 16px;
}

.insights__focus-grid {
	display: grid;
	gap: 16px;
	margin-top: 24px;
}

@media (min-width: 900px) {
	.insights__focus-grid {
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}
}

.insights__focus {
	background: rgba(15, 23, 42, 0.72);
	border-radius: 18px;
	border: 1px solid rgba(148, 163, 184, 0.16);
	padding: 18px;
	display: grid;
	gap: 10px;
}

.insights__recommendations {
	list-style: decimal;
	padding-left: 20px;
	margin: 18px 0 0;
	display: grid;
	gap: 12px;
	font-size: 14px;
}
</style>
