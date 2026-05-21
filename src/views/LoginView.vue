<template>
  <div class="max-w-md mx-auto mt-10 p-6 bg-base-100 rounded-lg shadow-xl border border-base-300">
    <h2 class="text-2xl font-bold mb-6 text-center">Login</h2>
    <form @submit.prevent="handleLogin" class="flex flex-col gap-4">
      <div class="form-control">
        <label class="label">
          <span class="label-text">Email</span>
        </label>
        <input type="email" v-model="email" placeholder="email@example.com" class="input input-bordered w-full" required />
      </div>
      <div class="form-control">
        <label class="label">
          <span class="label-text">Password</span>
        </label>
        <input type="password" v-model="password" placeholder="********" class="input input-bordered w-full" required />
      </div>
      <div v-if="errorMessage" class="alert alert-error mt-4">
        <span>{{ errorMessage }}</span>
      </div>
      <button type="submit" class="btn btn-primary mt-4">Login</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from "axios";

//http://127.0.0.1:8000/api/login

const email = ref('')
const password = ref('')
const errorMessage = ref('')

const sendReq = async () => {
  errorMessage.value = '' // Reset error message before new request
  const body = {
    email: email.value,
    password: password.value
  }
  return await axios.post('http://127.0.0.1:8000/api/login', body)
}

const handleLogin = async () => {
  console.log('Login attempt:', { email: email.value, password: password.value })
  try{
    const response = await sendReq()
    console.log('Login successful:', response.data)
    localStorage.setItem('data', response.data)
    return response.data
  } catch (e) {
    if (e.response && e.response.data) {
      console.error('Validation Error Details:', e.response.data)
      errorMessage.value = e.response.data.message || 'An error occurred during login.'
    } else {
      console.error('Login Error:', e)
      errorMessage.value = 'Could not connect to the server.'
    }
  }
}
</script>
