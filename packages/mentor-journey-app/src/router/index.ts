import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
	{ path: '/', redirect: '/dashboard' },
	{
		path: '/dashboard',
		name: 'dashboard',
		component: () => import('../views/DashboardView.vue'),
	},
	{
		path: '/encontros',
		name: 'encontros',
		component: () => import('../views/SessionPlannerView.vue'),
	},
	{
		path: '/missoes',
		name: 'missoes',
		component: () => import('../views/QuestBoardView.vue'),
	},
	{
		path: '/recompensas',
		name: 'recompensas',
		component: () => import('../views/RewardsView.vue'),
	},
	{
		path: '/insights',
		name: 'insights',
		component: () => import('../views/InsightsView.vue'),
	},
];

const router = createRouter({
	history: createWebHistory(),
	routes,
	scrollBehavior() {
		return { top: 0 };
	},
});

export default router;
