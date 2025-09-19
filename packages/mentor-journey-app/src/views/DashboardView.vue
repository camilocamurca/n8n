<template>
	<div class="dashboard">
		<section class="dashboard__hero surface-card">
			<div class="dashboard__hero-top">
				<div>
					<p class="dashboard__hero-label">Nível {{ level }}</p>
					<h1 class="dashboard__hero-title">
						Olá! Sua jornada de mentoria está em ritmo avançado 🚀
					</h1>
				</div>
				<div class="dashboard__hero-points">
					<span class="dashboard__hero-points-value">{{ totalXp }} XP</span>
					<p class="dashboard__hero-points-caption">
						Próximo nível em {{ nextLevelTarget - totalXp }} XP
					</p>
				</div>
			</div>

			<ProgressBar :value="levelProgress">
				{{ Math.round(levelProgress * 100) }}% da trilha atual completada
			</ProgressBar>

			<div class="dashboard__hero-grid">
				<div class="surface-card">
					<h2>Próximo encontro</h2>
					<template v-if="heroMeeting">
						<p class="dashboard__hero-date">{{ meetingDate(heroMeeting.date) }}</p>
						<p class="dashboard__hero-subtitle">{{ heroMeeting.title }}</p>
						<div class="dashboard__hero-tags">
							<span v-for="area in heroMeeting.focusAreas" :key="area" class="tag">{{ area }}</span>
						</div>
						<p class="dashboard__hero-cta">
							Prepare um destaque para celebrar: {{ heroMeeting.reflectionPrompt }}
						</p>
					</template>
					<p v-else>Nenhum encontro marcado. Que tal agendar uma mentoria?</p>
				</div>

				<div class="surface-card surface-card--accent">
					<h2>Missão em destaque</h2>
					<template v-if="heroQuest">
						<p class="dashboard__hero-subtitle">{{ heroQuest.title }}</p>
						<p>{{ heroQuest.description }}</p>
						<div class="dashboard__hero-tags">
							<span v-for="area in heroQuest.focusAreas" :key="area" class="tag">{{ area }}</span>
						</div>
						<ProgressBar
							:value="heroQuest.progress / 100"
							gradient="linear-gradient(135deg, #facc15, #f97316)"
						>
							<strong>{{ heroQuest.progress }}%</strong> concluído • recompensa de
							{{ heroQuest.xp }} XP
						</ProgressBar>
					</template>
					<p v-else>Todas as missões foram concluídas. Liberando novas oportunidades em breve!</p>
				</div>
			</div>
		</section>

		<section class="dashboard__stats card-grid card-grid--three">
			<StatCard icon="🔥" label="Streak de reflexão" :value="`${growthStreak} semanas`">
				Você registrou aprendizados por {{ growthStreak }} semanas consecutivas. Continue
				alimentando o diário para manter o ritmo.
			</StatCard>
			<StatCard icon="🧭" label="Momentum da fase" :value="`${stageMomentum}%`">
				Fase atual: {{ currentStage?.title ?? 'Exploração' }}. {{ stageMomentum }}% das missões
				estratégicas já foram concluídas.
			</StatCard>
			<StatCard
				icon="💡"
				label="Prontidão para o próximo passo"
				:value="`${readinessScore}%`"
				accent
			>
				Indicador que combina XP, consistência e avanços. Acima de 70% novos desafios são liberados
				automaticamente.
			</StatCard>
		</section>

		<section class="dashboard__insights card-grid card-grid--two">
			<div class="surface-card">
				<h2>Histórico recente de XP</h2>
				<p class="dashboard__section-subtitle">
					Monitoramento mensal para visualizar evolução contínua.
				</p>
				<XPTrendChart :data="xpHistory" />
			</div>
			<div class="surface-card">
				<h2>Distribuição de energia</h2>
				<ul class="dashboard__energy">
					<li v-for="item in xpByCategory" :key="item.category">
						<div>
							<strong>{{ xpCategoryLabel(item.category) }}</strong>
							<p>{{ item.xp }} XP acumulados</p>
						</div>
						<span class="badge">{{ Math.round((item.xp / totalXp) * 100) }}%</span>
					</li>
				</ul>
			</div>
		</section>

		<section class="surface-card">
			<div class="dashboard__section-header">
				<div>
					<h2>Mapa estratégico da mentoria</h2>
					<p class="dashboard__section-subtitle">
						Acompanhe as frentes prioritárias para equilibrar metas pessoais e profissionais.
					</p>
				</div>
				<RouterLink class="button button--ghost" to="/missoes">Ver missões</RouterLink>
			</div>
			<div class="dashboard__focus-grid">
				<article v-for="focus in focusStats" :key="focus.area" class="dashboard__focus-card">
					<header>
						<h3>{{ focus.area }}</h3>
						<span class="badge">{{ focus.xp }} XP</span>
					</header>
					<p>{{ focus.completed }} entregas concluídas · {{ focus.upcoming }} próximas ações</p>
				</article>
			</div>
		</section>

		<section class="surface-card">
			<div class="dashboard__section-header">
				<div>
					<h2>Ranking da comunidade</h2>
					<p class="dashboard__section-subtitle">
						Compare sua evolução com outras pessoas mentoradas neste ciclo.
					</p>
				</div>
				<RouterLink class="button button--ghost" to="/recompensas">Explorar conquistas</RouterLink>
			</div>
			<table class="table">
				<thead>
					<tr>
						<th>Mentorado(a)</th>
						<th>Função</th>
						<th>Pontuação</th>
						<th>Streak</th>
						<th>Destaque</th>
					</tr>
				</thead>
				<tbody>
					<tr v-for="entry in leaderboard" :key="entry.id">
						<td>{{ entry.name }}</td>
						<td>{{ entry.role }}</td>
						<td>{{ entry.xp }} XP</td>
						<td>{{ entry.streak }} semanas</td>
						<td>{{ entry.highlight }}</td>
					</tr>
				</tbody>
			</table>
		</section>
	</div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import { storeToRefs } from 'pinia';

import ProgressBar from '../components/ProgressBar.vue';
import StatCard from '../components/StatCard.vue';
import XPTrendChart from '../components/XPTrendChart.vue';
import { useJourneyStore } from '../stores/journeyStore';

const journey = useJourneyStore();

const {
	totalXp,
	level,
	levelProgress,
	nextLevelTarget,
	xpHistory,
	xpByCategory,
	upcomingMeetings,
	activeQuests,
	focusStats,
	growthStreak,
	stageMomentum,
	readinessScore,
	leaderboard,
	stages,
} = storeToRefs(journey);

const heroMeeting = computed(() => upcomingMeetings.value[0]);
const heroQuest = computed(() => activeQuests.value.find((quest) => quest.status === 'active'));
const currentStage = computed(() => stages.value.find((stage) => stage.status === 'em-andamento'));

const meetingDate = (iso: string) =>
	new Date(iso).toLocaleString('pt-BR', {
		weekday: 'long',
		day: '2-digit',
		month: 'long',
		hour: '2-digit',
		minute: '2-digit',
	});

const xpCategoryLabel = (category: string) => {
	switch (category) {
		case 'encontro':
			return 'Encontros de mentoria';
		case 'missao':
			return 'Missões estratégicas';
		case 'realizacao':
			return 'Conquistas';
		case 'habito':
			return 'Hábitos gamificados';
		default:
			return category;
	}
};
</script>

<style scoped>
.dashboard {
	display: grid;
	gap: 32px;
}

.dashboard__hero {
	display: grid;
	gap: 24px;
}

.dashboard__hero-top {
	display: flex;
	flex-wrap: wrap;
	gap: 16px;
	align-items: flex-start;
	justify-content: space-between;
}

.dashboard__hero-label {
	text-transform: uppercase;
	font-size: 12px;
	letter-spacing: 0.06em;
	color: rgba(148, 163, 184, 0.75);
}

.dashboard__hero-title {
	font-size: clamp(26px, 3vw, 32px);
	font-weight: 700;
	margin: 8px 0 0;
	color: #f8fafc;
	line-height: 1.3;
}

.dashboard__hero-points {
	text-align: right;
}

.dashboard__hero-points-value {
	font-size: clamp(30px, 4vw, 44px);
	font-weight: 700;
}

.dashboard__hero-points-caption {
	font-size: 13px;
	color: rgba(148, 163, 184, 0.8);
}

.dashboard__hero-grid {
	display: grid;
	gap: 20px;
}

@media (min-width: 900px) {
	.dashboard__hero-grid {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}
}

.dashboard__hero-date {
	font-size: 13px;
	text-transform: uppercase;
	letter-spacing: 0.05em;
	color: rgba(148, 163, 184, 0.8);
}

.dashboard__hero-subtitle {
	font-size: 18px;
	font-weight: 600;
	margin: 8px 0;
}

.dashboard__hero-tags {
	display: flex;
	flex-wrap: wrap;
	gap: 6px;
	margin-bottom: 8px;
}

.dashboard__hero-cta {
	font-size: 14px;
	line-height: 1.6;
}

.dashboard__insights {
	align-items: stretch;
}

.dashboard__energy {
	list-style: none;
	margin: 24px 0 0;
	padding: 0;
	display: grid;
	gap: 16px;
}

.dashboard__energy li {
	display: flex;
	align-items: center;
	justify-content: space-between;
	background: rgba(148, 163, 184, 0.08);
	padding: 14px 16px;
	border-radius: 16px;
}

.dashboard__focus-grid {
	margin-top: 24px;
	display: grid;
	gap: 16px;
}

@media (min-width: 900px) {
	.dashboard__focus-grid {
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}
}

.dashboard__focus-card {
	padding: 18px;
	border-radius: 18px;
	background: rgba(15, 23, 42, 0.68);
	border: 1px solid rgba(148, 163, 184, 0.14);
	display: grid;
	gap: 10px;
}

.dashboard__focus-card header {
	display: flex;
	justify-content: space-between;
	align-items: center;
}

.dashboard__section-header {
	display: flex;
	flex-wrap: wrap;
	gap: 16px;
	align-items: center;
	justify-content: space-between;
}

.dashboard__section-subtitle {
	margin-top: 6px;
	font-size: 14px;
}
</style>
