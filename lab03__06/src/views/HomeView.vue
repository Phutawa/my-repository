<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from 'axios'
import type { User } from '@/types'
import UserCard from '@/components/UserCard.vue'

const users = ref<User[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

onMounted(async () => {
  try {
    const response = await axios.get<User[]>('https://jsonplaceholder.typicode.com/users')
    users.value = response.data
  } catch (err: any) {
    console.error('Error fetching users:', err)
    error.value = 'Failed to load users.'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <main class="flex flex-col items-center p-5">
    <h1 class="text-gray-700">Users List</h1>
    <div v-if="loading" class="text-lg text-gray-600">Loading users...</div>
    <div v-else-if="error" class="text-lg text-red-500">{{ error }}</div>
    <div v-else class="flex flex-col items-center gap-4">
      <UserCard v-for="user in users" :key="user.id" :user="user" />
    </div>
  </main>
</template>

