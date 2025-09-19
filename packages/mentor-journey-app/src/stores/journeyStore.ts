import { computed, ref } from 'vue';
import { defineStore } from 'pinia';

type MeetingStatus = 'scheduled' | 'completed' | 'missed';
type QuestStatus = 'active' | 'completed' | 'locked';

type XpCategory = 'encontro' | 'missao' | 'realizacao' | 'habito';

export interface Meeting {
	id: number;
	title: string;
	mentor: string;
	focusAreas: string[];
	date: string;
	status: MeetingStatus;
	xpReward: number;
	location: string;
	notes?: string;
	completedOn?: string;
	reflectionPrompt?: string;
}

export interface Quest {
	id: number;
	title: string;
	description: string;
	xp: number;
	status: QuestStatus;
	progress: number;
	dueDate: string;
	focusAreas: string[];
	milestones: { id: number; label: string; completed: boolean }[];
	completedOn?: string;
	supportMaterial?: string;
}

export interface Achievement {
	id: number;
	title: string;
	description: string;
	icon: string;
	xp: number;
	unlockedAt: string;
	category: 'ritual' | 'impacto' | 'consistencia' | 'lideranca';
}

export interface Reflection {
	id: number;
	week: number;
	highlight: string;
	challenge: string;
	nextFocus: string;
	createdAt: string;
}

export interface Mission {
	id: number;
	title: string;
	description: string;
	xp: number;
	category: 'networking' | 'aprendizado' | 'bem-estar';
	completed: boolean;
	completedAt?: string;
}

interface XpEntry {
	id: number;
	source: string;
	xp: number;
	category: XpCategory;
	date: string;
	referenceId?: string;
}

export interface JourneyStage {
	id: number;
	title: string;
	description: string;
	xpTarget: number;
	status: 'concluida' | 'em-andamento' | 'planejada';
	focus: string;
	tasks: { id: number; label: string; completed: boolean }[];
}

export interface LeaderboardEntry {
	id: number;
	name: string;
	role: string;
	xp: number;
	streak: number;
	highlight: string;
}

export interface FocusStat {
	area: string;
	xp: number;
	completed: number;
	upcoming: number;
}

let sequenceId = 1000;

const nextId = () => {
	sequenceId += 1;
	return sequenceId;
};

const addDays = (date: string, days: number) => {
	const base = new Date(date);
	base.setDate(base.getDate() + days);
	return base.toISOString();
};

const monthKey = (isoDate: string) => {
	const date = new Date(isoDate);
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
};

export const useJourneyStore = defineStore('journey', () => {
	const meetings = ref<Meeting[]>([
		{
			id: 1,
			title: 'Mapeamento de metas e propósito',
			mentor: 'Ana Souza',
			focusAreas: ['Autoconhecimento', 'Carreira'],
			date: addDays(new Date().toISOString(), 5),
			status: 'scheduled',
			xpReward: 120,
			location: 'Videoconferência',
			notes: 'Validar bússola de carreira e alinhar expectativas para o ciclo.',
			reflectionPrompt: 'Qual mudança de mentalidade você quer reforçar até o próximo encontro?',
		},
		{
			id: 2,
			title: 'Experimento de posicionamento profissional',
			mentor: 'Ana Souza',
			focusAreas: ['Carreira', 'Comunicação'],
			date: addDays(new Date().toISOString(), 18),
			status: 'scheduled',
			xpReward: 140,
			location: 'Coworking Zona Sul',
			notes: 'Testar novo pitch e receber feedback estratégico.',
			reflectionPrompt: 'Que resultado indicará que seu posicionamento está claro?',
		},
		{
			id: 3,
			title: 'Check de consistência e rituais',
			mentor: 'Ana Souza',
			focusAreas: ['Produtividade', 'Bem-estar'],
			date: addDays(new Date().toISOString(), -9),
			status: 'completed',
			xpReward: 110,
			location: 'Videoconferência',
			notes: 'Celebrar conquistas, revisar OKRs pessoais e ajustar rituais.',
			completedOn: addDays(new Date().toISOString(), -9),
			reflectionPrompt: 'Qual ritual trouxe mais energia para sua semana?',
		},
		{
			id: 4,
			title: 'Mentoria de impacto e liderança',
			mentor: 'Rafael Lima',
			focusAreas: ['Liderança', 'Influência'],
			date: addDays(new Date().toISOString(), -23),
			status: 'completed',
			xpReward: 160,
			location: 'Evento interno',
			notes: 'Revisar avanços na rede de apoio e plano de mentoria reversa.',
			completedOn: addDays(new Date().toISOString(), -23),
			reflectionPrompt: 'Que feedback você ofereceu à sua rede nesta etapa?',
		},
	]);

	const quests = ref<Quest[]>([
		{
			id: 1,
			title: 'Missão Radar de Autenticidade',
			description: 'Conduza entrevistas com 5 pessoas-chave para mapear forças e pontos cegos.',
			xp: 180,
			status: 'active',
			progress: 60,
			dueDate: addDays(new Date().toISOString(), 12),
			focusAreas: ['Autoconhecimento', 'Comunicação'],
			milestones: [
				{ id: 1, label: 'Definir roteiro das entrevistas', completed: true },
				{ id: 2, label: 'Realizar 3 entrevistas', completed: true },
				{ id: 3, label: 'Consolidar insights e próximos passos', completed: false },
			],
		},
		{
			id: 2,
			title: 'Sprint de Networking intencional',
			description:
				'Ative conexões estratégicas e planeje mentorias reversas com líderes da comunidade.',
			xp: 220,
			status: 'active',
			progress: 40,
			dueDate: addDays(new Date().toISOString(), 25),
			focusAreas: ['Influência', 'Carreira'],
			milestones: [
				{ id: 1, label: 'Mapear 10 contatos-chave', completed: true },
				{ id: 2, label: 'Agendar 3 conversas de valor', completed: false },
				{ id: 3, label: 'Documentar aprendizados e próximos passos', completed: false },
			],
		},
		{
			id: 3,
			title: 'Laboratório de Liderança Empática',
			description:
				'Criar experimentos para ampliar a escuta ativa na equipe e medir impacto em clima.',
			xp: 260,
			status: 'locked',
			progress: 0,
			dueDate: addDays(new Date().toISOString(), 42),
			focusAreas: ['Liderança', 'Bem-estar'],
			milestones: [
				{ id: 1, label: 'Definir indicadores de clima', completed: false },
				{ id: 2, label: 'Testar rituais de check-in semanais', completed: false },
				{ id: 3, label: 'Compartilhar resultados com mentor', completed: false },
			],
		},
	]);

	const achievements = ref<Achievement[]>([
		{
			id: 1,
			title: 'Guardião da Consistência',
			description: 'Completou 4 semanas seguidas registrando reflexões profundas.',
			icon: '🔥',
			xp: 150,
			unlockedAt: addDays(new Date().toISOString(), -14),
			category: 'consistencia',
		},
		{
			id: 2,
			title: 'Embaixador da Rede',
			description: 'Ativou mentores especialistas e gerou oportunidades para outras pessoas.',
			icon: '🤝',
			xp: 200,
			unlockedAt: addDays(new Date().toISOString(), -28),
			category: 'impacto',
		},
		{
			id: 3,
			title: 'Designer de Futuro',
			description: 'Documentou visão de carreira com mapa de habilidades emergentes.',
			icon: '🧭',
			xp: 180,
			unlockedAt: addDays(new Date().toISOString(), -36),
			category: 'lideranca',
		},
	]);

	const reflections = ref<Reflection[]>([
		{
			id: 1,
			week: 45,
			highlight:
				'Consegui apresentar uma proposta de solução com clareza em reunião com diretoria.',
			challenge: 'Dar visibilidade às minhas entregas sem parecer auto promocional.',
			nextFocus: 'Testar storytelling com dados e feedback do mentor.',
			createdAt: addDays(new Date().toISOString(), -3),
		},
		{
			id: 2,
			week: 44,
			highlight: 'Aprimorei meu ritual de preparação para os encontros semanais.',
			challenge: 'Criar tempo protegido para estudos de tendências.',
			nextFocus: 'Bloquear blocos de 90 minutos duas vezes por semana.',
			createdAt: addDays(new Date().toISOString(), -10),
		},
		{
			id: 3,
			week: 43,
			highlight: 'Mentoria reversa rendeu insights poderosos sobre liderança inclusiva.',
			challenge: 'Traduzir aprendizados em ações mensuráveis com minha equipe.',
			nextFocus: 'Co-criar indicadores com squad e revisar quinzenalmente.',
			createdAt: addDays(new Date().toISOString(), -17),
		},
	]);

	const missions = ref<Mission[]>([
		{
			id: 1,
			title: 'Compartilhe uma vitória no canal da comunidade',
			description: 'Alimente a rede com aprendizados práticos e convide alguém para reagir.',
			xp: 45,
			category: 'networking',
			completed: true,
			completedAt: addDays(new Date().toISOString(), -1),
		},
		{
			id: 2,
			title: 'Pratique micro-reflexões diárias',
			description: 'Reserve 5 minutos para registrar energia, conquistas e intenções.',
			xp: 35,
			category: 'bem-estar',
			completed: false,
		},
		{
			id: 3,
			title: 'Enviar pedido de feedback estruturado',
			description: 'Convide alguém do seu círculo a compartilhar insights sobre seus avanços.',
			xp: 55,
			category: 'aprendizado',
			completed: false,
		},
	]);

	const xpLog = ref<XpEntry[]>([
		{
			id: 1,
			source: 'Mentoria de impacto e liderança',
			xp: 160,
			category: 'encontro',
			date: addDays(new Date().toISOString(), -23),
			referenceId: 'meeting-4',
		},
		{
			id: 2,
			source: 'Check de consistência e rituais',
			xp: 110,
			category: 'encontro',
			date: addDays(new Date().toISOString(), -9),
			referenceId: 'meeting-3',
		},
		{
			id: 3,
			source: 'Missão Radar de Autenticidade',
			xp: 90,
			category: 'missao',
			date: addDays(new Date().toISOString(), -6),
			referenceId: 'quest-1-parcial',
		},
		{
			id: 4,
			source: 'Guardiã da Consistência',
			xp: 150,
			category: 'realizacao',
			date: addDays(new Date().toISOString(), -14),
			referenceId: 'achievement-1',
		},
		{
			id: 5,
			source: 'Embaixador da Rede',
			xp: 200,
			category: 'realizacao',
			date: addDays(new Date().toISOString(), -28),
			referenceId: 'achievement-2',
		},
	]);

	const stages = ref<JourneyStage[]>([
		{
			id: 1,
			title: 'Exploração e Autoconhecimento',
			description: 'Clarifique identidade profissional, valores e fortalezas com dados reais.',
			xpTarget: 400,
			status: 'concluida',
			focus: 'autenticidade',
			tasks: [
				{ id: 1, label: 'Mapa de propósito preenchido', completed: true },
				{ id: 2, label: 'Feedback 360 consolidado', completed: true },
				{ id: 3, label: 'Plano de desenvolvimento inicial criado', completed: true },
			],
		},
		{
			id: 2,
			title: 'Experimentação guiada',
			description: 'Rodar ciclos curtos de experimentos com mentoria estratégica.',
			xpTarget: 520,
			status: 'em-andamento',
			focus: 'posicionamento',
			tasks: [
				{ id: 1, label: 'Definir indicador de sucesso do experimento', completed: true },
				{ id: 2, label: 'Rodar 2 experimentos com acompanhamento', completed: false },
				{ id: 3, label: 'Registrar aprendizados acionáveis', completed: false },
			],
		},
		{
			id: 3,
			title: 'Influência e impacto sistêmico',
			description: 'Escalar aprendizados, nutrir rede de mentores e gerar impacto coletivo.',
			xpTarget: 680,
			status: 'planejada',
			focus: 'liderança',
			tasks: [
				{ id: 1, label: 'Desenhar plano de mentoria reversa', completed: false },
				{ id: 2, label: 'Mapear indicadores de impacto', completed: false },
				{ id: 3, label: 'Compartilhar narrativa de evolução', completed: false },
			],
		},
	]);

	const leaderboard = ref<LeaderboardEntry[]>([
		{
			id: 1,
			name: 'Você',
			role: 'Produtora de impacto',
			xp: 920,
			streak: 4,
			highlight: 'Fez curadoria de 3 novas conexões para a comunidade.',
		},
		{
			id: 2,
			name: 'Carlos Mendes',
			role: 'Product Manager',
			xp: 870,
			streak: 3,
			highlight: 'Compartilhou framework de decisão no encontro coletivo.',
		},
		{
			id: 3,
			name: 'Luana Ribeiro',
			role: 'Tech Lead',
			xp: 820,
			streak: 2,
			highlight: 'Conduziu sessão aberta sobre liderança empática.',
		},
	]);

	const registerXp = (entry: Omit<XpEntry, 'id' | 'date'> & { date?: string }) => {
		const xpEntry: XpEntry = {
			id: nextId(),
			date: entry.date ?? new Date().toISOString(),
			...entry,
		};
		const existingIndex = xpLog.value.findIndex(
			(item) => item.referenceId && item.referenceId === entry.referenceId,
		);
		if (existingIndex >= 0) {
			xpLog.value.splice(existingIndex, 1, xpEntry);
		} else {
			xpLog.value.push(xpEntry);
		}
	};

	const removeXpByReference = (referenceId: string) => {
		xpLog.value = xpLog.value.filter((entry) => entry.referenceId !== referenceId);
	};

	const scheduleMeeting = (
		meeting: Omit<Meeting, 'id' | 'status'> & { status?: MeetingStatus },
	) => {
		const payload: Meeting = {
			id: nextId(),
			status: meeting.status ?? 'scheduled',
			...meeting,
		};
		meetings.value.push(payload);
		if (payload.status === 'completed') {
			registerXp({
				source: `Mentoria: ${payload.title}`,
				xp: payload.xpReward,
				category: 'encontro',
				referenceId: `meeting-${payload.id}`,
			});
		}
	};

	const markMeetingCompleted = (meetingId: number) => {
		const meeting = meetings.value.find((item) => item.id === meetingId);
		if (!meeting || meeting.status === 'completed') return;

		meeting.status = 'completed';
		meeting.completedOn = new Date().toISOString();
		registerXp({
			source: `Mentoria: ${meeting.title}`,
			xp: meeting.xpReward,
			category: 'encontro',
			referenceId: `meeting-${meeting.id}`,
		});
	};

	const reopenMeeting = (meetingId: number) => {
		const meeting = meetings.value.find((item) => item.id === meetingId);
		if (!meeting || meeting.status !== 'completed') return;

		meeting.status = 'scheduled';
		meeting.completedOn = undefined;
		removeXpByReference(`meeting-${meeting.id}`);
	};

	const updateQuestProgress = (questId: number, progress: number) => {
		const quest = quests.value.find((item) => item.id === questId);
		if (!quest) return;

		quest.progress = Math.min(100, Math.max(0, progress));
		if (quest.progress >= 100 && quest.status !== 'completed') {
			quest.status = 'completed';
			quest.completedOn = new Date().toISOString();
			quest.milestones.forEach((milestone) => {
				milestone.completed = true;
			});
			registerXp({
				source: `Missão: ${quest.title}`,
				xp: quest.xp,
				category: 'missao',
				referenceId: `quest-${quest.id}`,
			});
		} else if (quest.status === 'completed' && quest.progress < 100) {
			quest.status = 'active';
			quest.completedOn = undefined;
			removeXpByReference(`quest-${quest.id}`);
		}
	};

	const toggleMilestone = (questId: number, milestoneId: number) => {
		const quest = quests.value.find((item) => item.id === questId);
		if (!quest) return;

		const milestone = quest.milestones.find((item) => item.id === milestoneId);
		if (!milestone) return;

		milestone.completed = !milestone.completed;
		const completed = quest.milestones.filter((item) => item.completed).length;
		quest.progress = Math.round((completed / quest.milestones.length) * 100);
	};

	const toggleMissionCompletion = (missionId: number) => {
		const mission = missions.value.find((item) => item.id === missionId);
		if (!mission) return;

		mission.completed = !mission.completed;
		if (mission.completed) {
			mission.completedAt = new Date().toISOString();
			registerXp({
				source: `Hábito: ${mission.title}`,
				xp: mission.xp,
				category: 'habito',
				referenceId: `mission-${mission.id}`,
			});
		} else {
			mission.completedAt = undefined;
			removeXpByReference(`mission-${mission.id}`);
		}
	};

	const addReflection = (
		payload: Omit<Reflection, 'id' | 'createdAt'> & { createdAt?: string },
	) => {
		reflections.value.unshift({
			id: nextId(),
			createdAt: payload.createdAt ?? new Date().toISOString(),
			...payload,
		});
	};

	const totalXp = computed(() => xpLog.value.reduce((sum, entry) => sum + entry.xp, 0));

	const xpThresholds = [0, 400, 900, 1500, 2200, 3000];

	const level = computed(() => {
		const xp = totalXp.value;
		let current = 1;
		for (let index = 0; index < xpThresholds.length; index += 1) {
			if (xp >= xpThresholds[index]) {
				current = index + 1;
			}
		}
		return current;
	});

	const currentLevelBase = computed(() => xpThresholds[Math.max(level.value - 1, 0)] ?? 0);
	const nextLevelTarget = computed(() => xpThresholds[level.value] ?? totalXp.value + 400);

	const levelProgress = computed(() => {
		const span = nextLevelTarget.value - currentLevelBase.value;
		if (span === 0) return 1;
		return (totalXp.value - currentLevelBase.value) / span;
	});

	const xpByCategory = computed(() => {
		const map = new Map<XpCategory, number>();
		xpLog.value.forEach((entry) => {
			map.set(entry.category, (map.get(entry.category) ?? 0) + entry.xp);
		});
		return Array.from(map.entries()).map(([category, xp]) => ({ category, xp }));
	});

	const xpHistory = computed(() => {
		const grouped = new Map<string, { xp: number; dates: string[] }>();
		xpLog.value.forEach((entry) => {
			const key = monthKey(entry.date);
			if (!grouped.has(key)) {
				grouped.set(key, { xp: 0, dates: [] });
			}
			const bucket = grouped.get(key)!;
			bucket.xp += entry.xp;
			bucket.dates.push(entry.date);
		});

		return Array.from(grouped.entries())
			.map(([key, value]) => ({
				key,
				xp: value.xp,
				label: new Date(value.dates[0]).toLocaleDateString('pt-BR', {
					month: 'short',
					year: '2-digit',
				}),
				sort: key,
			}))
			.sort((a, b) => (a.sort < b.sort ? -1 : 1))
			.slice(-6);
	});

	const upcomingMeetings = computed(() =>
		meetings.value
			.filter((meeting) => meeting.status !== 'completed')
			.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
	);

	const completedMeetings = computed(() =>
		meetings.value
			.filter((meeting) => meeting.status === 'completed')
			.sort(
				(a, b) =>
					new Date(b.completedOn ?? b.date).getTime() - new Date(a.completedOn ?? a.date).getTime(),
			),
	);

	const activeQuests = computed(() => quests.value.filter((quest) => quest.status !== 'locked'));
	const unlockedAchievements = computed(() =>
		achievements.value.sort(
			(a, b) => new Date(b.unlockedAt).getTime() - new Date(a.unlockedAt).getTime(),
		),
	);

	const focusStats = computed<FocusStat[]>(() => {
		const focusMap = new Map<string, FocusStat>();

		const ensureFocus = (area: string) => {
			if (!focusMap.has(area)) {
				focusMap.set(area, { area, xp: 0, completed: 0, upcoming: 0 });
			}
			return focusMap.get(area)!;
		};

		meetings.value.forEach((meeting) => {
			meeting.focusAreas.forEach((area) => {
				const entry = ensureFocus(area);
				if (meeting.status === 'completed') {
					entry.xp += meeting.xpReward;
					entry.completed += 1;
				} else {
					entry.upcoming += 1;
				}
			});
		});

		quests.value.forEach((quest) => {
			quest.focusAreas.forEach((area) => {
				const entry = ensureFocus(area);
				if (quest.status === 'completed') {
					entry.xp += quest.xp;
					entry.completed += 1;
				}
			});
		});

		return Array.from(focusMap.values()).sort((a, b) => b.xp - a.xp);
	});

	const growthStreak = computed(() => {
		const sorted = [...reflections.value].sort((a, b) => b.week - a.week);
		if (!sorted.length) return 0;
		let streak = 1;
		let expected = sorted[0].week - 1;
		for (let index = 1; index < sorted.length; index += 1) {
			if (sorted[index].week === expected) {
				streak += 1;
				expected -= 1;
			} else if (sorted[index].week < expected) {
				break;
			}
		}
		return streak;
	});

	const journeyTimeline = computed(() => {
		const events: { id: string; title: string; description: string; date: string; icon: string }[] =
			[];

		completedMeetings.value.forEach((meeting) => {
			events.push({
				id: `meeting-${meeting.id}`,
				title: `Mentoria • ${meeting.title}`,
				description: meeting.notes ?? 'Encontro registrado.',
				date: meeting.completedOn ?? meeting.date,
				icon: '🧠',
			});
		});

		quests.value
			.filter((quest) => quest.status === 'completed' && quest.completedOn)
			.forEach((quest) => {
				events.push({
					id: `quest-${quest.id}`,
					title: `Missão • ${quest.title}`,
					description: quest.description,
					date: quest.completedOn!,
					icon: '🚀',
				});
			});

		achievements.value.forEach((achievement) => {
			events.push({
				id: `achievement-${achievement.id}`,
				title: `Conquista • ${achievement.title}`,
				description: achievement.description,
				date: achievement.unlockedAt,
				icon: achievement.icon,
			});
		});

		return events.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
	});

	const stageMomentum = computed(() => {
		const currentStage = stages.value.find((stage) => stage.status === 'em-andamento');
		if (!currentStage) return 0;
		const completedTasks = currentStage.tasks.filter((task) => task.completed).length;
		return Math.round((completedTasks / currentStage.tasks.length) * 100);
	});

	const readinessScore = computed(() => {
		const xpScore = Math.min(1, totalXp.value / 1200);
		const streakScore = Math.min(1, growthStreak.value / 6);
		const stageScore = stageMomentum.value / 100;
		return Math.round(((xpScore + streakScore + stageScore) / 3) * 100);
	});

	const recommendedResources = computed(() => {
		const needsStorytelling = focusStats.value.some(
			(item) => item.area === 'Comunicação' && item.upcoming > 0,
		);
		return [
			{
				id: 'toolkit-1',
				title: 'Toolkit de storytelling estratégico',
				description: 'Modelos de narrativa e scripts para comunicar valor com confiança.',
				format: 'Mídia interativa',
				suggestedFor: ['Comunicação', 'Carreira'],
			},
			{
				id: 'ritual-1',
				title: 'Ritual de energia semanal',
				description: 'Sequência de perguntas para calibrar foco, energia e impacto a cada semana.',
				format: 'Template Notion',
				suggestedFor: ['Bem-estar', 'Produtividade'],
			},
			{
				id: 'podcast-1',
				title: needsStorytelling
					? 'Podcast: Comunicação sem ruído'
					: 'Masterclass: Mentoria reversa na prática',
				description: needsStorytelling
					? 'Insights rápidos para transformar feedbacks em narrativas inspiradoras.'
					: 'Aprenda a criar trocas de valor com sua rede de mentores e mentorados.',
				format: needsStorytelling ? 'Podcast 12 min' : 'Masterclass 45 min',
				suggestedFor: needsStorytelling ? ['Comunicação'] : ['Liderança', 'Influência'],
			},
		];
	});

	return {
		meetings,
		quests,
		achievements,
		reflections,
		missions,
		stages,
		leaderboard,
		totalXp,
		xpByCategory,
		xpHistory,
		level,
		levelProgress,
		nextLevelTarget,
		upcomingMeetings,
		completedMeetings,
		activeQuests,
		unlockedAchievements,
		focusStats,
		growthStreak,
		journeyTimeline,
		stageMomentum,
		readinessScore,
		recommendedResources,
		scheduleMeeting,
		markMeetingCompleted,
		reopenMeeting,
		updateQuestProgress,
		toggleMilestone,
		toggleMissionCompletion,
		addReflection,
	};
});
