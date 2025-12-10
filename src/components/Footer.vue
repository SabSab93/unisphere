<template>
  <footer class="footer">
    <div class="container footer-content">
      <div class="footer-section">
        <h4>🌍 Unisphere</h4>
        <p>Le campus virtuel pour les étudiants en formation à distance</p>
      </div>
      <div class="footer-section">
        <h4>Liens</h4>
        <ul>
          <li><a href="#features">Fonctionnalités</a></li>
          <li><a href="#events">Événements</a></li>
          <li><a href="#rewards">Récompenses</a></li>
        </ul>
      </div>
      <div class="footer-section">
        <h4>Infos</h4>
        <ul>
          <li><a href="#">📧 Contact</a></li>
          <li><a href="#">📚 À propos</a></li>
          <li><a href="#">🎓 Projet MBA</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; 2025 Unisphere. Démo MVP. Tous droits réservés.</p>
    </div>
  </footer>
</template>

<script setup>
// Pas de logique nécessaire
</script>

<style scoped>
.footer {
  background: var(--color-bg-navy);
  border-top: 1px solid rgba(34, 193, 195, 0.1);
  padding: 3rem 0 1rem 0;
  margin-top: 5rem;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.footer-section h4 {
  color: var(--color-primary);
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

.footer-section p {
  color: var(--color-text-secondary);
  font-size: 0.95rem;
}

.footer-section ul {
  list-style: none;
}

.footer-section li {
  margin-bottom: 0.5rem;
}

.footer-section a {
  color: var(--color-text-secondary);
  text-decoration: none;
  transition: color var(--duration-normal);
}

.footer-section a:hover {
  color: var(--color-primary);
}

.footer-bottom {
  text-align: center;
  padding-top: 2rem;
  border-top: 1px solid rgba(34, 193, 195, 0.1);
  color: var(--color-text-secondary);
  font-size: 0.9rem;
}

@media (max-width: 768px) {
  .footer {
    padding: 2rem 0 1rem 0;
  }

  .footer-content {
    gap: 1.5rem;
  }
}
</style>
