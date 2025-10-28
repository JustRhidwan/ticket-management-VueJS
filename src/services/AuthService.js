export default {
  login(email, password) {
    const user = JSON.parse(localStorage.getItem('ticketapp_user'))
    if (user && user.email === email && user.password === password) {
      localStorage.setItem('ticketapp_session', JSON.stringify({ email }))
      return true
    }
    return false
  },

  signup(email, password) {
    localStorage.setItem('ticketapp_user', JSON.stringify({ email, password }))
    localStorage.setItem('ticketapp_session', JSON.stringify({ email }))
  },

  logout() {
    localStorage.removeItem('ticketapp_session')
  },

  getSession() {
    return JSON.parse(localStorage.getItem('ticketapp_session'))
  }
}