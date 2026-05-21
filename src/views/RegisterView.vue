<template>
  <div class="max-w-md mx-auto mt-10 p-6 bg-base-100 rounded-lg shadow-xl border border-base-300">
    <h2 class="text-2xl font-bold mb-6 text-center">Register</h2>
    <form @submit.prevent="handleRegister" class="flex flex-col gap-4">
      <div class="form-control">
        <label class="label">
          <span class="label-text">Name</span>
        </label>
        <input type="text" v-model="name" placeholder="John Doe" class="input input-bordered w-full" required />
      </div>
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
      <div class="form-control">
        <label class="label">
          <span class="label-text">Role</span>
        </label>
        <select v-model="role" class="select select-bordered w-full" required>
          <option disabled value="">Select a role</option>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
      </div>
      <button type="submit" class="btn btn-primary mt-4">Register</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from "axios";

const name = ref('')
const email = ref('')
const password = ref('')
const role = ref('')



const handleRegister = async () => {
  console.log('Register attempt:', { name: name.value, email: email.value, password: password.value, role: role.value })
  const body = { name: name.value, email: email.value, password: password.value, role: role.value };
  try{
    const response = await axios.post('http://127.0.0.1:8000/api/register', body)
    console.log('Register successful:', response.data)
    return response.data
  }catch (e) {

    console.log(e)

  }
}
</script>
