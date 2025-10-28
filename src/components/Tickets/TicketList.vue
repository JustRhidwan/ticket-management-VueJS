<script setup>
import { ref } from 'vue'
import TicketService from '../../services/TicketService'
import toast from '../../utils/toast'

const tickets = ref(TicketService.getTickets())
const newTicket = ref({ title: '', description: '', status: 'open' })

const addTicket = () => {
  if (!newTicket.value.title.trim()) return toast('Title required', 'error')
  TicketService.addTicket({ ...newTicket.value })
  tickets.value = TicketService.getTickets()
  newTicket.value = { title: '', description: '', status: 'open' }
  toast('Ticket added', 'success')
}

const deleteTicket = (id) => {
  TicketService.deleteTicket(id)
  tickets.value = TicketService.getTickets()
  toast('Ticket deleted', 'success')
}
</script>

<template>
  <div class="tickets">
    <h2 class="text-gradient">Tickets</h2>

    <form @submit.prevent="addTicket">
      <input v-model="newTicket.title" placeholder="Title" />
      <textarea v-model="newTicket.description" placeholder="Description"></textarea>
      <select v-model="newTicket.status" id="select">
        <option value="open">Open</option>
        <option value="in_progress">In Progress</option>
        <option value="closed">Closed</option>
      </select>
      <button type="submit">Add Ticket</button>
    </form>

    <ul>
      <li v-for="t in tickets" :key="t.id">
        <strong>{{ t.title }}</strong> — {{ t.status }}
        <button @click="deleteTicket(t.id)">Delete</button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.tickets {
  max-width: 600px;
  margin: 2rem auto;
}
form {
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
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
#select {
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
}
@media (max-width: 600px) {
  .tickets {
    padding: 0 1rem;
  }
}
</style>