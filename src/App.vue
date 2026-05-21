<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header class="p-4 bg-base-200 shadow-md mb-4 flex gap-4">
    <nav class="flex gap-4">
      <RouterLink to="/" class="btn btn-ghost">Home</RouterLink>
      <RouterLink to="/about" class="btn btn-ghost">About</RouterLink>
      <RouterLink to="/users" class="btn btn-ghost">Users</RouterLink>
      <RouterLink to="/cities" class="btn btn-ghost">Cities</RouterLink>
      <RouterLink to="/dashboard" class="btn btn-ghost">Dashboard</RouterLink>
      <RouterLink to="/user/1" class="btn btn-ghost">User Profile</RouterLink>
      <RouterLink to="/login" class="btn btn-ghost">Login</RouterLink>
      <RouterLink to="/register" class="btn btn-ghost">Register</RouterLink>
    </nav>
  </header>

  <main class="container mx-auto p-4">
    <RouterView />
  </main>

  <template >
    <footer class="p-4 bg-base-200 shadow-md mt-4">
      <p>&copy; 2024 Vue Router</p>
    </footer>
  </template>
</template>
