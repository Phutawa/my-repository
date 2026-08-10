<script setup lang="ts">
import type { Event } from '@/types'

defineProps<{
  event: Event
}>()
</script>

<template>
  <RouterLink class="event-link" :to="{ name: 'event-detail-view', params: { id: event.id } }">
    <div class="event-class">
      <div class="cursor-pointer border border-gray-600 p-[20px] w-[250px] mb-[18px] hover:scale-101 hover:shadow-sp">
        <h2>{{ event.title }}</h2>
        <div class="event-meta">{{ event.time }} on {{ event.date }}</div>
        <p class="event-desc">{{ event.description }}</p>
        <div class="event-footer">
          <div class="event-location">📍 {{ event.location }}</div>
          <div class="event-organizer">Organizer: {{ event.organizer }}</div>
          <div class="event-pets">Pets allowed: {{ event.petsAllowed ? 'Yes' : 'No' }}</div>
        </div>
      </div>
    </div>
  </RouterLink>
</template>

<style scoped>
.event-link {
  text-decoration: none;
  color: #2c3e50;
}
.event-class {
  display: flex;
  justify-content: center;
}
.event-meta {
  color: #39495c;
  margin-top: 8px;
  font-weight: 500;
}
.event-desc {
  margin: 12px 0;
  color: #3b4252;
}
.event-footer {
  display: flex;
  gap: 12px;
  font-size: 0.9rem;
  color: #556070;
  margin-top: 8px;
  flex-wrap: wrap;
}
.event-location { font-weight: 600; }
</style>
