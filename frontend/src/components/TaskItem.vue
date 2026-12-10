<script setup lang="ts">
import type { Task } from '@/api/tasks'

// The task to display, received from the parent
defineProps<{ task: Task }>()

// Events sent to the parent
const emit = defineEmits<{ toggle: [task: Task]; remove: [id: number] }>()
</script>

<template>
  <li class="task" :class="[task.priority, { done: task.done }]">
    <input type="checkbox" :checked="task.done" @change="emit('toggle', task)" />
    <RouterLink :to="`/tasks/${task.id}`" class="title">{{ task.title }}</RouterLink>
    <span class="badge">{{ task.priority }}</span>
    <button class="delete" @click="emit('remove', task.id)">Delete</button>
  </li>
</template>

<style scoped>
.task { display: flex; align-items: center; gap: 10px; padding: 10px; margin: 6px 0; list-style: none; background: white; border-radius: 6px; border-left: 6px solid #ccc; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12); }
.task.high { border-left-color: #e53935; }
.task.medium { border-left-color: #fb8c00; }
.task.low { border-left-color: #43a047; }
.title { flex: 1; color: #222; text-decoration: none; overflow-wrap: anywhere; }
.title:hover { text-decoration: underline; }
.task.done .title { text-decoration: line-through; color: #888; }
.badge { font-size: 0.8em; padding: 2px 8px; background: #eceff1; border-radius: 10px; }
.delete { padding: 4px 10px; color: #c62828; background: white; border: 1px solid #c62828; border-radius: 6px; cursor: pointer; }
</style>