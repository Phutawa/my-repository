<script setup lang="ts">
import { useUserStore } from '@/stores/user'
import { storeToRefs } from 'pinia'

const store = useUserStore()
const { user } = storeToRefs(store)
</script>

<template>
  <div class="flex flex-col items-center px-5 py-10">
    <div v-if="user" class="border border-[#ddd] rounded-lg p-[30px] max-w-[600px] w-full bg-white shadow-[0_4px_12px_rgba(0,0,0,0.05)] text-left">
      <h2 class="mt-0 text-gray-800 border-b-2 border-[#eee] pb-2.5">{{ user.name }}</h2>
      <p class="my-2 text-gray-600"><strong>Email:</strong> {{ user.email }}</p>
      <p class="my-2 text-gray-600"><strong>Company:</strong> {{ user.company.name }}</p>
      
      <div class="my-5 pb-2.5 border-b border-[#eee]">
        <router-link class="font-bold text-gray-800 no-underline mr-2.5" exact-active-class="!text-green-500" :to="{ name: 'user-detail', params: { id: user.id } }" exact>Profile</router-link> |
        <router-link class="font-bold text-gray-800 no-underline mr-2.5 ml-2.5" exact-active-class="!text-green-500" :to="{ name: 'user-posts', params: { id: user.id } }">Posts</router-link> |
        <router-link class="font-bold text-gray-800 no-underline mr-2.5 ml-2.5" exact-active-class="!text-green-500" :to="{ name: 'user-edit', params: { id: user.id } }">Edit</router-link>
      </div>

      <router-view :user="user" />

      <router-link to="/" class="inline-block mt-[30px] text-green-500 no-underline font-bold hover:underline">← Back to Users</router-link>
    </div>
  </div>
</template>

