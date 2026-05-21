<template>
  <div>
    <h1 class="text-3xl font-bold mb-4">User Profile</h1>
    <div class="card bg-base-200 shadow-xl p-6">
      <p class="text-lg">
        Viewing details for User ID: <span class="font-bold text-primary">{{ userId }}</span>
      </p>
      
      <div class="mt-6 flex gap-2">
        <button class="btn btn-primary" @click="goToNextUser">Next User</button>
        <button class="btn btn-outline" @click="$router.push('/')">Go Home</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

// Access the dynamic parameter from the route
const userId = computed(() => route.params.id)

// Function to demonstrate programmatic navigation with dynamic params
const goToNextUser = () => {
  const nextId = parseInt(userId.value) + 1 || 1;
  router.push(`/user/${nextId}`)
}
</script>
