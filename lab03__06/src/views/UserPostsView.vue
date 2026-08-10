<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from 'axios'
import type { Post } from '@/types'
import { useRoute } from 'vue-router'

const posts = ref<Post[]>([])
const loading = ref(true)
const error = ref<string | null>(null)
const route = useRoute()

onMounted(async () => {
  try {
    const response = await axios.get<Post[]>(`https://jsonplaceholder.typicode.com/posts?userId=${route.params.id}`)
    posts.value = response.data
  } catch (err: any) {
    console.error('Error fetching posts:', err)
    error.value = 'Failed to load posts.'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="user-posts">
    <h3>User Posts</h3>
    <div v-if="loading" class="status">Loading posts...</div>
    <div v-else-if="error" class="status error">{{ error }}</div>
    <ul v-else-if="posts.length > 0">
      <li v-for="post in posts" :key="post.id">
        <h4>{{ post.title }}</h4>
        <p>{{ post.body }}</p>
      </li>
    </ul>
    <p v-else>No posts found.</p>
  </div>
</template>

<style scoped>
.user-posts {
  margin-top: 20px;
}
h3 {
  color: #2c3e50;
  margin-bottom: 10px;
}
ul {
  list-style-type: none;
  padding: 0;
}
li {
  border: 1px solid #ddd;
  padding: 15px;
  margin-bottom: 15px;
  border-radius: 6px;
  background-color: #f9f9f9;
}
h4 {
  margin-top: 0;
  margin-bottom: 8px;
  color: #333;
}
p {
  margin: 0;
  color: #666;
}
.status {
  color: #666;
}
.error {
  color: red;
}
</style>
