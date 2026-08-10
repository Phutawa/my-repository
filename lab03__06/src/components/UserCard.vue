<script setup lang="ts">
import { type User } from '@/types'

defineProps<{
  user: User
}>()
</script>

<template>
  <RouterLink :to="{ name: 'user-detail', params: { id: user.id } }" class="user-link">
    <div class="user-card">
      <h2>{{ user.name }}</h2>
      <p><strong>Email:</strong> {{ user.email }}</p>
      <p><strong>Company:</strong> {{ user.company.name }}</p>
    </div>
  </RouterLink>
</template>

<style scoped>
.user-link {
  text-decoration: none;
  color: inherit;
  display: block;
}
.user-card {
  padding: 20px;
  width: 350px;
  border: 1px solid #39495c;
  margin-bottom: 18px;
  border-radius: 8px;
  text-align: center;
  background-color: white;
  transition: all 0.3s ease;
}
.user-card:hover {
  transform: scale(1.02);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}
h2 {
  margin-top: 0;
  color: #2c3e50;
  font-size: 1.2rem;
}
p {
  margin: 8px 0;
  color: #555;
}
</style>
