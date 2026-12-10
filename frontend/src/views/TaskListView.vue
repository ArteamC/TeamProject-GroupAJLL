<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useTaskStore } from '@/stores/tasks'
import type { Priority } from '@/api/tasks'
import TaskForm from '@/components/TaskForm.vue'
import TaskItem from '@/components/TaskItem.vue'

const store = useTaskStore()
// storeToRefs keeps the store values reactive
const { tasks, pendingTasks, doneTasks, loading, error } = storeToRefs(store)

// Filter buttons
const filters = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'done', label: 'Completed' },
] as const
const filter = ref<'all' | 'pending' | 'done'>('all')

// The list displayed depends on the selected filter
const visibleTasks = computed(() => {
  if (filter.value === 'pending') return pendingTasks.value
  if (filter.value === 'done') return doneTasks.value
  return tasks.value
})

// Load the tasks from the API when the page opens
onMounted(() => store.fetchTasks())

function handleAdd(title: string, priority: Priority) {
  store.addTask(title, priority)
}

function handleRemove(id: number) {
  if (confirm('Delete this task?')) store.removeTask(id)
}
</script>

<template>
  <section>
    <h2>My tasks</h2>
    <TaskForm @add="handleAdd" />

    <div class="filters">
      <button
        v-for="f in filters"
        :key="f.value"
        :class="{ active: filter === f.value }"
        @click="filter = f.value"
      >
        {{ f.label }}
      </button>
    </div>

    <p v-if="error" class="error">
      {{ error }} <button @click="store.fetchTasks()">Retry</button>
    </p>
    <p v-if="loading">Loading...</p>
    <ul v-else-if="visibleTasks.length > 0" class="list">
      <TaskItem
        v-for="task in visibleTasks"
        :key="task.id"
        :task="task"
        @toggle="store.toggleTask"
        @remove="handleRemove"
      />
    </ul>
    <p v-else-if="!error" class="empty">No tasks to show.</p>
  </section>
</template>

<style scoped>
.filters { display: flex; gap: 8px; margin-bottom: 10px; }
.filters button { padding: 6px 12px; background: white; border: 1px solid #ccc; border-radius: 6px; cursor: pointer; }
.filters button.active { color: white; background: #35495e; border-color: #35495e; }
.list { padding: 0; }
.error { padding: 10px; color: #c62828; background: #ffebee; border-radius: 6px; }
.empty { color: #666; }
</style>