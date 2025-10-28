<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import AuthService from '../services/AuthService'
import TicketService from '../services/TicketService'

const router = useRouter()
const tickets = ref(TicketService.getTickets())

const total = computed(() => tickets.value.length)
const open = computed(() => tickets.value.filter(t => t.status === 'open').length)
const inProgress = computed(() => tickets.value.filter(t => t.status === 'in_progress').length)
const closed = computed(() => tickets.value.filter(t => t.status === 'closed').length)

const logout = () => {
  AuthService.logout()
  router.push('/')
}
</script>

<template>
  <div class="dashboard">
    <h2 class="text-gradient">Dashboard</h2>
    <div class="stats">
      <div>Total: {{ total }}</div>
      <div>Open: {{ open }}</div>
      <div>In Progress: {{ inProgress }}</div>
      <div>Closed: {{ closed }}</div>
    </div>
    <router-link to="/tickets" class="btn">Manage Tickets</router-link>
    <button @click="logout" class="logout">Logout</button>
  </div>
</template>

<style scoped>
.dashboard {
  text-align: center;
}
.stats {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin: 2rem 0;
}
.btn, .logout {
  margin: 0.5rem;
  padding: 0.6rem 1.2rem;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 5px;
}
.logout {
  background: #d9534f;
}
</style>