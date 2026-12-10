import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { api, type Task, type Stats, type Priority } from '@/api/tasks'

// The store keeps the tasks shared by all the pages of the app
export const useTaskStore = defineStore('tasks', () => {
  const tasks = ref<Task[]>([])
  const stats = ref<Stats | null>(null)
  const loading = ref(false)
  const error = ref('')

  // Computed lists, recalculated automatically when tasks change
  const pendingTasks = computed(() => tasks.value.filter((t) => !t.done))
  const doneTasks = computed(() => tasks.value.filter((t) => t.done))

  // Runs an API call and stores the error message if it fails
  async function run<T>(action: () => Promise<T>): Promise<T | null> {
    error.value = ''
    try {
      return await action()
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Unexpected error'
      return null
    }
  }

  async function fetchTasks() {
    loading.value = true
    const data = await run(() => api.getTasks())
    if (data) tasks.value = data
    loading.value = false
  }

  async function fetchStats() {
    const data = await run(() => api.getStats())
    if (data) stats.value = data
  }

  async function addTask(title: string, priority: Priority) {
    const task = await run(() => api.createTask({ title, priority }))
    if (task) tasks.value.push(task)
    return task
  }

  async function updateTask(id: number, changes: Partial<Omit<Task, 'id'>>) {
    const updated = await run(() => api.updateTask(id, changes))
    if (updated) {
      const index = tasks.value.findIndex((t) => t.id === id)
      if (index !== -1) tasks.value[index] = updated
    }
    return updated
  }

  async function toggleTask(task: Task) {
    return updateTask(task.id, { done: !task.done })
  }

  async function removeTask(id: number) {
    const deleted = await run(() => api.deleteTask(id))
    if (deleted) tasks.value = tasks.value.filter((t) => t.id !== id)
    return deleted
  }

  return {
    tasks, stats, loading, error, pendingTasks, doneTasks,
    fetchTasks, fetchStats, addTask, updateTask, toggleTask, removeTask,
  }
})