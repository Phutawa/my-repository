<script setup lang="ts">
import { useMessageStore } from '@/stores/message'
import { useRouter } from 'vue-router'

const store = useMessageStore()
const router = useRouter()

const editUser = () => {
  store.updateMessage('update is in progress')
  setTimeout(() => {
    store.resetMessage()
  }, 5000)
  router.push({ name: 'home' })
}
</script>

<template>
  <div class="user-edit">
    <p>Edit user data here</p>
    <button @click="editUser">Update User</button>
  </div>
</template>

<style scoped>
.user-edit {
  margin-top: 20px;
}
button {
  padding: 10px 20px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
button:hover {
  background-color: #3aa876;
}
</style>
