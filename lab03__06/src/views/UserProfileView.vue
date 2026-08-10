<script setup lang="ts">
import type { User } from '@/types'

defineProps<{
  user: User
}>()
</script>

<template>
  <div class="user-profile">
    <h3>Profile Information</h3>
    <p v-if="user.address">
      <strong>Address:</strong> {{ user.address.street }}, {{ user.address.suite }}, {{ user.address.city }}, {{ user.address.zipcode }}
    </p>
    <p v-if="user.phone"><strong>Phone:</strong> {{ user.phone }}</p>
  </div>
</template>

<style scoped>
.user-profile {
  margin-top: 20px;
}
h3 {
  color: #2c3e50;
}
</style>
