import { createRouter, createWebHistory } from 'vue-router'
import MainPage from '@/pages/MainPage.vue'
import StudentPage from '@/pages/StudentPage.vue'
import NotFound from '@/pages/NotFound.vue'

const router = createRouter({
	history: createWebHistory(import.meta.env.BASE_URL),
	routes: [
		{
			path: '/',
			name: 'home',
			component: MainPage,
		},
		{
			path: '/students/:id',
			component: StudentPage,
			name: 'students',
			props: true,
		},
		{ path: '/:pathMatch(.*)*', component: NotFound, name: 'not-found' },
	],
})

export default router
