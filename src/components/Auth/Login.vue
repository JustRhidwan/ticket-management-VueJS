<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AuthService from '../../services/AuthService'
import toast from '../../utils/toast'

const email = ref('')
const password = ref('')
const router = useRouter()

const handleLogin = () => {
  if (AuthService.login(email.value, password.value)) {
    toast('Login successful!', 'success')
    router.push('/dashboard')
  } else {
    toast('Invalid credentials', 'error')
  }
}
</script>

<template>
  <div class="auth">
    <h2 class="text-gradient">Login</h2>
    <form @submit.prevent="handleLogin">
      <input v-model="email" placeholder="Email" />
      <input v-model="password" placeholder="Password" type="password" />
      <button type="submit">Login</button>
    </form>
    <router-link id="singupLink" to="/auth/signup">Don't have an account? Signup</router-link>
  </div>
</template>

<style scoped>
.auth {
  max-width: 400px;
  margin: 4rem auto;
}
form {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
input {
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
}
button {
  padding: 0.6rem 1.2rem;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}
#singupLink {
  display: block;
  margin-top: 1rem;
  text-align: center;
}
</style>