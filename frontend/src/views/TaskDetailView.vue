<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { api, type Task, type Priority } from '@/api/tasks'
import { useTaskStore } from '@/stores/tasks'

const route = useRoute()
const router = useRouter()
const store = useTaskStore()

// The id comes from the URL: /tasks/:id
const id = Number(route.params.id)

const task = ref<Task | null>(null)
const loadError = ref('')
const title = ref('')
const priority = ref<Priority>('medium')
const formError = ref('')
const message = ref('')

// Load this task from the API
onMounted(async () => {
  try {
    const loaded = await api.getTask(id)
    task.value = loaded
    title.value = loaded.title
    priority.value = loaded.priority
  } catch (e) {
    loadError.value = e instanceof Error ? e.message : 'Unexpected error'
  }
})

async function save() {
  message.value = ''
  formError.value = ''
  if (title.value.trim() === '') {
    formError.value = 'The title cannot be empty'
    return
  }
  const updated = await store.updateTask(id, { title: title.value.trim(), priority: priority.value })
  if (updated) {
    task.value = updated
    message.value = 'Task saved'
  } else {
    formError.value = store.error
  }
}

async function toggle() {
  if (!task.value) return
  const updated = await store.updateTask(id, { done: !task.value.done })
  if (updated) task.value = updated
  else formError.value = store.error
}

async function remove() {
  if (!confirm('Delete this task?')) return
  const deleted = await store.removeTask(id)
  if (deleted) router.push('/')
  else formError.value = store.error
}
</script>

<template>
  <section>
    <RouterLink to="/" class="back">← Back to tasks</RouterLink>

    <p v-if="loadError" class="error">{{ loadError }}</p>

    <form v-else-if="task" class="card" @submit.prevent="save">
      <h2>Task #{{ task.id }}</h2>
      <p>Status: <strong>{{ task.done ? 'Completed' : 'Pending' }}</strong></p>
      <label>Title <input v-model="title" maxlength="100" /></label>
      <label>
        Priority
        <select v-model="priority">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </label>
      <p v-if="formError" class="error">{{ formError }}</p>
      <p v-if="message" class="success">{{ message }}</p>
      <div class="actions">
        <button type="submit">Save</button>
        <button type="button" @click="toggle">
          {{ task.done ? 'Mark as pending' : 'Mark as completed' }}
        </button>
        <button type="button" class="danger" @click="remove">Delete</button>
      </div>
    </form>

    <p v-else>Loading...</p>
  </section>
</template>

<style scoped>
.back { display: inline-block; margin-bottom: 10px; color: #35495e; }
.card { display: flex; flex-direction: column; gap: 12px; padding: 20px; background: white; border-radius: 8px; box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15); }
.card h2 { margin: 0; }
label { display: flex; flex-direction: column; gap: 4px; font-weight: bold; }
input, select { padding: 8px; border: 1px solid #ccc; border-radius: 6px; }
.actions { display: flex; flex-wrap: wrap; gap: 8px; }
button { padding: 8px 14px; color: white; background: #42b883; border: none; border-radius: 6px; cursor: pointer; }
button.danger { background: #c62828; }
.error { padding: 10px; color: #c62828; background: #ffebee; border-radius: 6px; }
.success { color: #2e7d32; font-weight: bold; }
</style>