<template>
    <div id="app">
        <nav class="navbar">
          <div class="navbar-logo">Meu App Vue</div>
          <ul class="navbar-links">
            <li><router-link to="/">Início</router-link></li>
            <li><router-link to="/about">Sobre</router-link></li>
          </ul>
        </nav>
        <router-view />
    </div>
</template>

<script setup>
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #1e1e2f;
  padding: 1rem 2rem;
  box-shadow: 0 2px 6px rgba(0,0,0,0.15);
}

.navbar-logo {
  font-size: 1.5rem;
  font-weight: bold;
  color: #ffffff;
}

.navbar-links {
  list-style: none;
  display: flex;
  gap: 1.5rem;
  margin: 0;
  padding: 0;
}

.navbar-links li a {
  text-decoration: none;
  color: #ffffff;
  font-weight: 500;
  transition: color 0.3s ease;
}

.navbar-links li a:hover {
  color: #00d4ff;
}
</style>
