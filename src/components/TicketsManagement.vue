<script setup>
import { ref, computed, onMounted } from 'vue'
import TicketForm from '../components/Tickets/TicketForm.vue'
import toast from '../utils/toast'
import AuthService from '../services/AuthService'

const tickets = ref([])
const showForm = ref(false)
const editing = ref(false)
const selectedTicket = ref(null)

const loadTickets = () => {
  try {
    const savedTickets = JSON.parse(localStorage.getItem('ticketapp_tickets')) || []
    tickets.value = savedTickets
  } catch (error) {
    toast('Failed to load tickets. Please retry.', 'error')
  }
}

const saveTickets = () => {
  localStorage.setItem('ticketapp_tickets', JSON.stringify(tickets.value))
}

// Create or Update Ticket
const handleSave = (ticket) => {
  if (editing.value) {
    const index = tickets.value.findIndex((t) => t.id === ticket.id)
    if (index !== -1) tickets.value[index] = ticket
    toast('Ticket updated successfully!', 'success')
  } else {
    tickets.value.push(ticket)
    toast('Ticket created successfully!', 'success')
  }
  saveTickets()
  closeForm()
}

// Delete Ticket
const handleDelete = (id) => {
  if (confirm('Are you sure you want to delete this ticket?')) {
    tickets.value = tickets.value.filter((t) => t.id !== id)
    saveTickets()
    toast('Ticket deleted successfully!', 'success')
  }
}

const openForm = () => {
  selectedTicket.value = null
  editing.value = false
  showForm.value = true
}

const editTicket = (ticket) => {
  selectedTicket.value = ticket
  editing.value = true
  showForm.value = true
}

const closeForm = () => {
  selectedTicket.value = null
  editing.value = false
  showForm.value = false
}

// Dashboard Stats
const totalTickets = computed(() => tickets.value.length)
const openTickets = computed(() => tickets.value.filter((t) => t.status === 'open').length)
const resolvedTickets = computed(() => tickets.value.filter((t) => t.status === 'closed').length)

onMounted(() => {
  if (!AuthService.isAuthenticated()) {
    toast('Your session has expired — please log in again.', 'error')
    window.location.href = '/auth/login'
    return
  }
  loadTickets()
})
</script>

<template>
  <div class="tickets-container">
    <header class="tickets-header">
      <h2>Ticket Management</h2>
      <button @click="openForm">+ Create Ticket</button>
    </header>

    <section class="stats">
      <div class="stat-box open">
        <h3>{{ openTickets }}</h3>
        <p>Open Tickets</p>
      </div>
      <div class="stat-box in_progress">
        <h3>{{ totalTickets - openTickets - resolvedTickets }}</h3>
        <p>In Progress</p>
      </div>
      <div class="stat-box closed">
        <h3>{{ resolvedTickets }}</h3>
        <p>Closed Tickets</p>
      </div>
    </section>

    <TicketForm
      v-if="showForm"
      :isEdit="editing"
      :ticket="selectedTicket"
      @save="handleSave"
      @cancel="closeForm"
    />

    <section v-else class="ticket-list">
      <div v-if="tickets.length === 0" class="empty">
        <p>No tickets found. Create one to get started!</p>
      </div>

      <div
        v-for="ticket in tickets"
        :key="ticket.id"
        class="ticket-card"
      >
        <div class="ticket-info">
          <h3>{{ ticket.title }}</h3>
          <p>{{ ticket.description || 'No description provided.' }}</p>
          <span class="status" :class="ticket.status">{{ ticket.status }}</span>
        </div>

        <div class="actions">
          <button @click="editTicket(ticket)">Edit</button>
          <button class="delete" @click="handleDelete(ticket.id)">Delete</button>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.tickets-container {
  max-width: 1440px;
  margin: 0 auto;
  padding: 2rem;
}

.tickets-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.tickets-header button {
  padding: 0.8rem 1.2rem;
  background: var(--primary);
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-weight: 600;
}

.stats {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 2rem;
}

.stat-box {
  flex: 1;
  min-width: 200px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  text-align: center;
  padding: 1rem;
}

.stat-box.open {
  border-left: 6px solid #28a745;
}
.stat-box.in_progress {
  border-left: 6px solid #ffc107;
}
.stat-box.closed {
  border-left: 6px solid #6c757d;
}

.ticket-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1rem;
}

.ticket-card {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.ticket-info h3 {
  margin-bottom: 0.5rem;
}

.status {
  display: inline-block;
  padding: 0.3rem 0.7rem;
  border-radius: 5px;
  font-size: 0.8rem;
  text-transform: capitalize;
  margin-top: 0.5rem;
  font-weight: 600;
}
.status.open {
  background: #d4edda;
  color: #155724;
}
.status.in_progress {
  background: #fff3cd;
  color: #856404;
}
.status.closed {
  background: #e2e3e5;
  color: #383d41;
}

.actions {
  display: flex;
  justify-content: space-between;
  margin-top: 1rem;
}

.actions button {
  flex: 1;
  margin: 0 0.3rem;
  padding: 0.5rem;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-weight: 500;
  color: white;
}

.actions button:first-child {
  background: var(--primary);
}
.actions .delete {
  background: #dc3545;
}
.empty {
  text-align: center;
  padding: 2rem;
  color: #555;
}
</style>