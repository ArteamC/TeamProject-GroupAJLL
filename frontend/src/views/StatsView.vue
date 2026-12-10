<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useTaskStore } from '@/stores/tasks'

const store = useTaskStore()
const { stats, error } = storeToRefs(store)

// Percentage of completed tasks (0 if there is no task)
const percent = computed(() =>
  stats.value && stats.value.total > 0
    ? Math.round((stats.value.done / stats.value.total) * 100)
    : 0,
)

// Load the statistics from the API when the page opens
onMounted(() => store.fetchStats())
</script>

<template>
  <section>
    <h2>Statistics</h2>

    <p v-if="error" class="error">{{ error }}</p>

    <div v-else-if="stats">
      <div class="cards">
        <div class="card"><span class="number">{{ stats.total }}</span>Total</div>
        <div class="card"><span class="number">{{ stats.done }}</span>Completed</div>
        <div class="card"><span class="number">{{ stats.pending }}</span>Pending</div>
      </div>

      <h3>Progress: {{ percent }}%</h3>
      <div class="bar"><div class="fill" :style="{ width: percent + '%' }"></div></div>

      <h3>By priority</h3>
      <ul class="priorities">
        <li v-for="(count, name) in stats.byPriority" :key="name">{{ name }}: {{ count }}</li>
      </ul>
    </div>

    <p v-else>Loading...</p>
  </section>
</template>

<style scoped>
.cards { display: flex; flex-wrap: wrap; gap: 10px; }
.card { flex: 1 1 120px; padding: 15px; text-align: center; background: white; border-radius: 8px; box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15); }
.number { display: block; font-size: 2em; font-weight: bold; color: #35495e; }
.bar { height: 16px; background: #e0e0e0; border-radius: 8px; overflow: hidden; }
.fill { height: 100%; background: #42b883; }
.priorities li { text-transform: capitalize; }
.error { padding: 10px; color: #c62828; background: #ffebee; border-radius: 6px; }
</style>