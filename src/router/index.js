import { createRouter, createWebHistory } from 'vue-router'
import Landing from '../components/Landing.vue'
import Login from '../components/Auth/Login.vue'
import Signup from '../components/Auth/Signup.vue'
import Dashboard from '../components/Dashboard.vue'
import TicketList from '../components/Tickets/TicketList.vue'
import TicketsManagement from '../components/TicketsManagement.vue'
import AuthService from '../services/AuthService'

const routes = [
  { path: '/', component: Landing },
  { path: '/auth/login', component: Login },
  { path: '/auth/signup', component: Signup },
  { path: '/dashboard', component: Dashboard, meta: { requiresAuth: true } },
  { path: '/tickets', component: TicketList, meta: { requiresAuth: true } },
  { path: '/:pathMatch(.)', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Auth guard
router.beforeEach((to) => {
  const isLoggedIn = AuthService.getSession()
  if (to.meta.requiresAuth && !isLoggedIn) return '/auth/login'
})

export default router