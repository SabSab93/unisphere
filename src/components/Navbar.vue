<template>
  <nav class="navbar">
    <div class="container navbar-content">
      <div class="navbar-brand">
        <span class="brand-logo">🌍</span>
        <span class="brand-name">Unisphere</span>
      </div>
      <ul class="navbar-links">
        <li><a href="#features">Fonctionnalités</a></li>
        <li><a href="#emotions">Bien-être</a></li>
        <li><a href="#events">Événements</a></li>
        <li><a href="#rewards">Récompenses</a></li>
        <li><button class="btn btn-primary btn-small">Demander démo</button></li>
      </ul>
    </div>
  </nav>
</template>

<script setup>
// Navbar simple - pas de logique spéciale
</script>

<style scoped>
.navbar {
  background: var(--color-bg-navy);
  border-bottom: 1px solid rgba(34, 193, 195, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(10px);
  background: rgba(11, 16, 32, 0.8);
}

.navbar-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
}

.navbar-brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 700;
  font-size: 1.5rem;
  color: var(--color-primary);
}

.brand-logo {
  font-size: 2rem;
}

.navbar-links {
  display: flex;
  list-style: none;
  gap: 3rem;
  align-items: center;
}

.navbar-links a {
  color: var(--color-text-secondary);
  text-decoration: none;
  transition: color var(--duration-normal);
  font-weight: 500;
}

.navbar-links a:hover {
  color: var(--color-primary);
}

@media (max-width: 768px) {
  .navbar-links {
    gap: 1rem;
    font-size: 0.9rem;
  }

  .navbar-content {
    padding: 0.75rem 1rem;
  }

  .navbar-links a {
    display: none;
  }

  .navbar-links button {
    display: block;
  }
}
</style>
