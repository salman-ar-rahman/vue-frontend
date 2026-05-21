<template>
  <div class="p-6 max-w-6xl mx-auto">
    <div class="text-center mb-8">
      <h1 class="text-4xl font-bold">👥 Users</h1>
      <p class="text-base-content/60 mt-1">Fetched from JSONPlaceholder API</p>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="flex flex-col items-center gap-4 mt-16">
      <span class="loading loading-spinner loading-lg text-primary"></span>
      <p class="text-base-content/60">Loading users...</p>
    </div>

    <!-- Error -->
    <div v-else-if="error" class="alert alert-error max-w-md mx-auto">
      <span>⚠️ {{ error }}</span>
    </div>

    <!-- Users Grid -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="user in users"
        :key="user.id"
        class="card bg-base-100 shadow-md border border-base-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
      >
        <div class="card-body gap-3">
          <!-- Avatar + Name -->
          <div class="flex items-center gap-3">
            <div class="avatar placeholder">
              <div class="bg-primary text-primary-content rounded-full w-12">
                <span class="text-xl font-bold">{{ user.name.charAt(0) }}</span>
              </div>
            </div>
            <div>
              <h2 class="card-title text-base">{{ user.name }}</h2>
              <p class="text-primary text-sm font-medium">@{{ user.username }}</p>
            </div>
          </div>

          <div class="divider my-0"></div>

          <!-- Details -->
          <ul class="text-sm text-base-content/70 space-y-1">
            <li class="flex items-center gap-2">
              <span>📧</span>
              <a :href="`mailto:${user.email}`" class="link link-hover link-primary truncate">{{ user.email }}</a>
            </li>
            <li class="flex items-center gap-2">
              <span>📞</span>
              <span>{{ user.phone }}</span>
            </li>
            <li class="flex items-center gap-2">
              <span>🌐</span>
              <a :href="`https://${user.website}`" target="_blank" class="link link-hover link-primary">{{ user.website }}</a>
            </li>
            <li class="flex items-center gap-2">
              <span>🏢</span>
              <span>{{ user.company.name }}</span>
            </li>
            <li class="flex items-center gap-2">
              <span>📍</span>
              <span>{{ user.address.city }}, {{ user.address.zipcode }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const users = ref([])
const loading = ref(true)
const error = ref(null)

onMounted(async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users')
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
    users.value = await response.json()
  } catch (err) {
    error.value = err.message || 'Failed to fetch users.'
  } finally {
    loading.value = false
  }
})
</script>
