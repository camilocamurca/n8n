<template>
	<div class="planner">
		<section class="surface-card">
			<div class="planner__header">
				<div>
					<h1>Planejador de encontros</h1>
					<p>
						Orquestre mentorias, defina focos estratégicos e acompanhe ganhos de XP em tempo real.
					</p>
				</div>
			</div>

			<form class="planner__form" @submit.prevent="schedule">
				<div class="planner__form-grid">
					<div class="input-group">
						<label for="title">Tema do encontro</label>
						<input
							id="title"
							v-model="form.title"
							placeholder="Ex: Feedback estratégico para pitch"
							required
						/>
					</div>
					<div class="input-group">
						<label for="mentor">Mentor(a)</label>
						<input
							id="mentor"
							v-model="form.mentor"
							placeholder="Nome da pessoa mentora"
							required
						/>
					</div>
					<div class="input-group">
						<label for="date">Data e horário</label>
						<input id="date" v-model="form.date" type="datetime-local" required />
					</div>
					<div class="input-group">
						<label for="location">Formato</label>
						<input
							id="location"
							v-model="form.location"
							placeholder="Videoconferência, presencial..."
							required
						/>
					</div>
					<div class="input-group">
						<label for="xp">Recompensa de XP</label>
						<input
							id="xp"
							v-model.number="form.xpReward"
							min="40"
							step="10"
							type="number"
							required
						/>
					</div>
				</div>

				<div class="planner__focus">
					<p>Selecione focos principais</p>
					<div class="planner__focus-tags">
						<button
							v-for="area in focusAreas"
							:key="area"
							type="button"
							class="button button--ghost"
							:class="{ 'planner__focus-tag--active': form.focusAreas.includes(area) }"
							@click="toggleFocus(area)"
						>
							{{ area }}
						</button>
					</div>
				</div>

				<div class="input-group">
					<label for="notes">Objetivo e preparação esperada</label>
					<textarea
						id="notes"
						v-model="form.notes"
						placeholder="Inclua links, materiais de apoio e rituais de preparação."
					></textarea>
				</div>

				<div class="input-group">
					<label for="prompt">Pergunta de reflexão pós-encontro</label>
					<input
						id="prompt"
						v-model="form.reflectionPrompt"
						placeholder="Que insight você deseja capturar após esse encontro?"
					/>
				</div>

				<button class="button planner__submit" type="submit">Adicionar ao mapa de encontros</button>
			</form>
		</section>

		<section class="planner__grid">
			<div class="planner__column">
				<h2>Próximos encontros</h2>
				<TransitionGroup name="fade" tag="div" class="planner__list">
					<MeetingCard
						v-for="meeting in upcomingMeetings"
						:key="meeting.id"
						:meeting="meeting"
						@complete="markMeetingCompleted"
						@reopen="reopenMeeting"
					/>
				</TransitionGroup>
				<p v-if="!upcomingMeetings.length" class="planner__empty">
					Sem encontros futuros — cadastre uma nova sessão.
				</p>
			</div>

			<div class="planner__column">
				<h2>Histórico recente</h2>
				<TransitionGroup name="fade" tag="div" class="planner__list">
					<MeetingCard
						v-for="meeting in completedMeetings"
						:key="meeting.id"
						:meeting="meeting"
						@complete="markMeetingCompleted"
						@reopen="reopenMeeting"
					/>
				</TransitionGroup>
				<p v-if="!completedMeetings.length" class="planner__empty">
					Conclua encontros para liberar novas conquistas.
				</p>
			</div>
		</section>
	</div>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { storeToRefs } from 'pinia';

import MeetingCard from '../components/MeetingCard.vue';
import { useJourneyStore } from '../stores/journeyStore';

const journey = useJourneyStore();

const { upcomingMeetings, completedMeetings } = storeToRefs(journey);

const focusAreas = [
	'Autoconhecimento',
	'Carreira',
	'Comunicação',
	'Produtividade',
	'Bem-estar',
	'Influência',
	'Liderança',
];

const form = reactive({
	title: '',
	mentor: '',
	date: '',
	location: '',
	xpReward: 120,
	focusAreas: [] as string[],
	notes: '',
	reflectionPrompt: '',
});

const resetForm = () => {
	form.title = '';
	form.mentor = '';
	form.date = '';
	form.location = '';
	form.xpReward = 120;
	form.focusAreas = [];
	form.notes = '';
	form.reflectionPrompt = '';
};

const toggleFocus = (area: string) => {
	if (form.focusAreas.includes(area)) {
		form.focusAreas = form.focusAreas.filter((item) => item !== area);
	} else {
		form.focusAreas = [...form.focusAreas, area];
	}
};

const schedule = () => {
	if (!form.title || !form.date || !form.mentor || !form.location || !form.focusAreas.length) {
		return;
	}

	journey.scheduleMeeting({
		title: form.title,
		mentor: form.mentor,
		date: new Date(form.date).toISOString(),
		location: form.location,
		xpReward: Number(form.xpReward),
		focusAreas: [...form.focusAreas],
		notes: form.notes,
		reflectionPrompt: form.reflectionPrompt,
	});

	resetForm();
};

const { markMeetingCompleted, reopenMeeting } = journey;
</script>

<style scoped>
.planner {
	display: grid;
	gap: 32px;
}

.planner__header {
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.planner__form {
	display: grid;
	gap: 20px;
	margin-top: 24px;
}

.planner__form-grid {
	display: grid;
	gap: 16px;
}

@media (min-width: 920px) {
	.planner__form-grid {
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}
}

.planner__focus {
	display: grid;
	gap: 12px;
}

.planner__focus-tags {
	display: flex;
	flex-wrap: wrap;
	gap: 10px;
}

.planner__focus-tag--active {
	background: linear-gradient(135deg, #6366f1, #14b8a6);
	color: #0f172a;
}

.planner__submit {
	justify-self: flex-start;
}

.planner__grid {
	display: grid;
	gap: 24px;
}

@media (min-width: 1020px) {
	.planner__grid {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}
}

.planner__column {
	display: grid;
	gap: 16px;
}

.planner__list {
	display: grid;
	gap: 16px;
}

.planner__empty {
	font-size: 14px;
	color: rgba(148, 163, 184, 0.8);
}
</style>
