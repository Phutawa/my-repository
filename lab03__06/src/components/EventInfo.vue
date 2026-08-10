<script setup lang="ts">
import type { Event } from '@/types'

defineProps<{
  event: Event
}>()
</script>

<style scoped>
.event-info {
  text-align: right;
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 14px;
}
.event-category,
.event-organizer {
  font-size: 14px;
}
</style>
