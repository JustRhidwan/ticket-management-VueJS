const STORAGE_KEY = 'ticketapp_tickets'

export default {
  getTickets() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  },

  addTicket(ticket) {
    const tickets = this.getTickets()
    ticket.id = Date.now()
    tickets.push(ticket)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets))
  },

  updateTicket(updated) {
    let tickets = this.getTickets()
    tickets = tickets.map(t => t.id === updated.id ? updated : t)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets))
  },

  deleteTicket(id) {
    let tickets = this.getTickets()
    tickets = tickets.filter(t => t.id !== id)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets))
  }
}