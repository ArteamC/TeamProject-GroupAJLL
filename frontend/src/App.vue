<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header class="header">
    <h1>Task Manager</h1>
    <nav>
      <RouterLink to="/">Tasks</RouterLink>
      <RouterLink to="/stats">Statistics</RouterLink>
    </nav>
  </header>

  <!-- The page matching the current URL is displayed here -->
  <main class="content">
    <RouterView />
  </main>
</template>

<style scoped>
.header { background: #35495e; color: white; padding: 12px 20px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
h1 { margin: 0; font-size: 1.4em; }
nav { display: flex; gap: 8px; }
nav a { color: white; text-decoration: none; padding: 6px 12px; border-radius: 6px; }
nav a.router-link-exact-active { background: #42b883; }
.content { max-width: 700px; margin: 20px auto; padding: 0 15px; }
</style>