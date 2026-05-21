<template>
  <div class="p-6 max-w-6xl mx-auto">
    <div class="text-center mb-8">
      <h1 class="text-4xl font-bold">🌍 Cities</h1>
      <p class="text-base-content/60 mt-1">Explore cities around the world</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="city in cities"
        :key="city.id"
        class="card bg-base-100 shadow-md border border-base-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
      >
        <div class="card-body gap-3">
          <!-- Header -->
          <div class="flex items-center gap-3">
            <div class="text-4xl">{{ city.emoji }}</div>
            <div>
              <h2 class="card-title">{{ city.name }}</h2>
              <p class="text-sm text-base-content/60">{{ city.country }}</p>
            </div>
          </div>

          <p class="text-sm text-base-content/70">{{ city.description }}</p>

          <div class="divider my-0"></div>

          <!-- Stats -->
          <ul class="text-sm text-base-content/70 space-y-1">
            <li class="flex items-center gap-2">
              <span>👥</span>
              <span>{{ city.population.toLocaleString() }} residents</span>
            </li>
            <li class="flex items-center gap-2">
              <span>🕐</span>
              <span>{{ city.timezone }}</span>
            </li>
            <li class="flex items-center gap-2">
              <span>🗣️</span>
              <span>{{ city.language }}</span>
            </li>
            <li class="flex items-center gap-2">
              <span>💰</span>
              <span>{{ city.currency }}</span>
            </li>
          </ul>

          <div class="card-actions mt-2">
            <div class="badge badge-primary badge-outline">{{ city.country }}</div>
            <div class="badge badge-ghost">{{ city.timezone }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import cities from '../data/cities.json'
</script>
