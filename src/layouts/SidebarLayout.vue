<template>
  <div class="flex min-h-screen">
    <!-- Sidebar -->
    <aside class="w-56 bg-base-200 p-4 flex flex-col gap-2 shadow-inner">
      <h2 class="text-lg font-bold px-2 mb-2">📋 Dashboard</h2>
      <ul class="menu menu-vertical gap-1 p-0">
        <li>
          <RouterLink to="/dashboard/page1" active-class="active">📄 Page 1</RouterLink>
        </li>
        <li>
          <RouterLink to="/dashboard/page2" active-class="active">📄 Page 2</RouterLink>
        </li>
        <li>
          <RouterLink to="/dashboard/page3" active-class="active">📄 Page 3</RouterLink>
        </li>
      </ul>
    </aside>

    <!-- Content -->
    <main class="flex-1 p-8">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>
