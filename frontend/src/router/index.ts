import { createRouter, createWebHistory } from 'vue-router'
import TaskListView from '@/views/TaskListView.vue'
import TaskDetailView from '@/views/TaskDetailView.vue'
import StatsView from '@/views/StatsView.vue'
import NotFoundView from '@/views/NotFoundView.vue'

// One route = one URL displayed by one page component
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'tasks', component: TaskListView },
    { path: '/tasks/:id', name: 'task-detail', component: TaskDetailView },
    { path: '/stats', name: 'stats', component: StatsView },
    // Any other URL shows the "not found" page
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
  ],
})

export default router