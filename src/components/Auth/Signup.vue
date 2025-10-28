<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AuthService from '../../services/AuthService'
import toast from '../../utils/toast'

const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const router = useRouter()

const handleSignup = () => {
  if (!email.value.trim() || !password.value.trim()) {
    toast('Email and password are required', 'error')
    return
  }

  if (password.value.length < 6) {
    toast('Password must be at least 6 characters', 'error')
    return
  }

  if (password.value !== confirmPassword.value) {
    toast('Passwords do not match', 'error')
    return
  }

  // Save user and session in localStorage
  AuthService.signup(email.value, password.value)
  toast('Signup successful!', 'success')
  router.push('/dashboard')
}
</script>

<template>
  <div class="auth">
    <h2>Create Account</h2>

    <form @submit.prevent="handleSignup">
      <input
        v-model="email"
        type="email"
        placeholder="Email"
        required
      />

      <input
        v-model="password"
        type="password"
        placeholder="Password"
        required
      />

      <input
        v-model="confirmPassword"
        type="password"
        placeholder="Confirm Password"
        required
      />

      <button type="submit">Sign Up</button>
    </form>

    <router-link to="/auth/login">
      Already have an account? Log in
    </router-link>
  </div>
</template>

<style scoped>
.auth {
  max-width: 400px;
  margin: 4rem auto;
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  text-align: center;
}

.auth h2 {
  margin-bottom: 1.5rem;
}

form {
  display: flex;
  flex-direction: column;}

  </style>