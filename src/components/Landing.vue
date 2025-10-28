<template>
  <div class="landing">
    <div class="container">
      <h1 class="text-gradient">Ticket Management App</h1>
      <p>Manage your tasks and tickets with ease</p>
      <div class="actions">
        <router-link to="/auth/login" class="btn">Login</router-link>
        <router-link to="/auth/signup" class="btn">Get Started</router-link>
      </div>
    </div>

    <footer>
       <p>&copy; © 2025 TicketApp Challenge</p>
    </footer>
  </div>
</template>

<style scoped>
.landing {
  text-align: center;

}
.actions {
  margin-top: 2rem;
  height: 70vh;
  width: 100vw;
}
.btn {
  background: #007bff;
  color: white;
  padding: 0.6rem 1.2rem;
  border-radius: 5px;
  text-decoration: none;
  margin: 0 0.5rem;
}
h1 {
   
}
</style>