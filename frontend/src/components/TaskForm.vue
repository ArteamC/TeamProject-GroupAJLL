<script setup lang="ts">
import { ref } from 'vue'
import type { Priority } from '@/api/tasks'

// Event sent to the parent when a valid task is submitted
const emit = defineEmits<{ add: [title: string, priority: Priority] }>()

const title = ref('')
const priority = ref<Priority>('medium')
const formError = ref('')

function submit() {
  // Validation: an empty title is refused
  if (title.value.trim() === '') {
    formError.value = 'Please enter a title'
    return
  }
  formError.value = ''
  emit('add', title.value.trim(), priority.value)
  title.value = ''
  priority.value = 'medium'
}
</script>

<template>
  <form class="form" @submit.prevent="submit">
    <input v-model="title" placeholder="New task..." maxlength="100" />
    <select v-model="priority">
      <option value="low">Low</option>
      <option value="medium">Medium</option>
      <option value="high">High</option>
    </select>
    <button type="submit">Add</button>
    <p v-if="formError" class="error">{{ formError }}</p>
  </form>
</template>

<style scoped>
.form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 15px; }
input { flex: 1 1 200px; padding: 8px; }
select, input { border: 1px solid #ccc; border-radius: 6px; }
select { padding: 8px; }
button { padding: 8px 16px; color: white; background: #42b883; border: none; border-radius: 6px; cursor: pointer; }
.error { flex-basis: 100%; margin: 0; color: #c62828; }
</style>