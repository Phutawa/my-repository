<script setup lang="ts">
import { ref, onMounted, computed, watchEffect } from 'vue'
import EventCard from '../components/EventCard.vue'
import EventInfo from '../components/EventInfo.vue'
import type { Event } from '@/types'
import EventService from '@/services/EventService'

const events = ref<Event[] | null>(null)
const totalEvents = ref(0)
const loading = ref(true)
const error = ref<string | null>(null)

const props = defineProps({
  page: {
    type: Number,
    required: true
  },
  pageSize: {
    type: Number,
    required: false,
    default: 3
  }
})

const currentPage = computed(() => props.page)
const currentPageSize = computed(() => props.pageSize)

const fetchEvents = async () => {
  try {
    loading.value = true
    events.value = null
    const response = await EventService.getEvents(currentPageSize.value, currentPage.value)
    console.log('Loaded event data:', response.data)
    events.value = response.data
    totalEvents.value = Number(response.headers['x-total-count'])
  } catch (err) {
    console.error('Event loading error:', err)
    error.value = err instanceof Error ? err.message : String(err)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  void fetchEvents()
})

watchEffect(() => {
  EventService.getEvents(currentPageSize.value, currentPage.value)
    .then((response) => {
      events.value = response.data
      totalEvents.value = Number(response.headers['x-total-count'])
    })
    .catch((error) => {
      console.error('Event loading error:', error)
      error.value = error instanceof Error ? error.message : String(error)
    })
})

const hasNextPage = computed(() => {
  const totalPages = Math.ceil(totalEvents.value / currentPageSize.value)
  return currentPage.value < totalPages
})
</script>

<template>
  <div class="flex flex-col items-center gap-5">
    <h1>Events For Good</h1>
    <div v-if="loading">Loading events...</div>
    <div v-else-if="error">{{ error }}</div>
    <div v-else class="flex flex-col items-center">
      <div v-for="event in events" :key="event.id" class="flex flex-col items-center gap-3">
        <EventInfo :event="event" />
        <EventCard :event="event" />
      </div>
      <div class="flex w-[290px]">
        <RouterLink
          id="page-prev"
          class="flex-1 no-underline text-gray-700 text-left"
          :to="{ name: 'event-list-view', query: { page: currentPage - 1, pageSize: currentPageSize } }"
          rel="prev"
          v-if="currentPage != 1"
        >
          &lt; Prev Page
        </RouterLink>
        <RouterLink
          id="page-next"
          class="flex-1 no-underline text-gray-700 text-right"
          :to="{ name: 'event-list-view', query: { page: currentPage + 1, pageSize: currentPageSize } }"
          rel="next"
          v-if="hasNextPage"
        >
          Next Page &gt;
        </RouterLink>
      </div>
    </div>
  </div>
</template>

