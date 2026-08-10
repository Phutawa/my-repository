<script setup lang="ts">
import { ref, onMounted } from 'vue'
import StudentService from '@/services/StudentService'

interface Student {
  name: string
  surname: string
  gpa: number
}

const students = ref<Student[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

const loadStudents = async () => {
  try {
    loading.value = true
    const response = await StudentService.getStudents()
    students.value = response.data
  } catch (err) {
    error.value = err instanceof Error ? err.message : String(err)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  void loadStudents()
})
</script>

<template>
  <div class="flex flex-col items-center gap-5">
    <h1>Students</h1>
    <div v-if="loading">Loading students...</div>
    <div v-else-if="error">{{ error }}</div>
    <div v-else class="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-[18px] w-full max-w-[960px]">
      <div v-for="student in students" :key="`${student.name}-${student.surname}`" class="border border-[#ccd6e0] rounded-xl p-[18px] shadow-[0_2px_12px_rgba(0,0,0,0.06)] bg-white">
        <h2 class="mb-2.5 text-[1.1rem]">{{ student.name }} {{ student.surname }}</h2>
        <p>GPA: {{ student.gpa }}</p>
      </div>
    </div>
  </div>
</template>

