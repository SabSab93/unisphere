<template>
  <section class="hero">
    <div class="container hero-content">
      <div class="hero-text">
        <h1 class="hero-title">
          <span class="gradient-text">Unisphere</span> – Le campus virtuel des étudiants en distanciel
        </h1>
        <p class="hero-subtitle">
          Nous recréons la vie de campus pour les étudiants à distance afin de réduire l'isolement, booster l'engagement et protéger la réputation des écoles.
        </p>
        <div class="hero-buttons">
          <button class="btn btn-primary">Demander une démo</button>
          <a href="#miniworld" class="btn btn-secondary">Voir le campus virtuel</a>
        </div>
      </div>
      <div class="hero-visual">
        <div class="hero-placeholder">
          <div class="floating-card card-1">
            <span class="card-emoji">👨‍🎓</span>
            <p>Étudiants connectés</p>
          </div>
          <div class="floating-card card-2">
            <span class="card-emoji">🎮</span>
            <p>Campus Virtuel</p>
          </div>
          <div class="floating-card card-3">
            <span class="card-emoji">🏆</span>
            <p>Récompenses</p>
          </div>
          <div class="gradient-orb orb-1"></div>
          <div class="gradient-orb orb-2"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// Pas de logique pour cette section
</script>

<style scoped>
.hero {
  padding: 6rem 0 4rem 0;
  position: relative;
  overflow: hidden;
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.hero-title {
  margin-bottom: 1.5rem;
}

.hero-subtitle {
  font-size: 1.1rem;
  color: var(--color-text-secondary);
  margin-bottom: 2.5rem;
  line-height: 1.8;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.hero-visual {
  position: relative;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-placeholder {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.floating-card {
  position: absolute;
  background: var(--color-bg-card);
  border: 2px solid var(--color-primary);
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  animation: float 3s ease-in-out infinite;
}

.card-emoji {
  font-size: 2.5rem;
  display: block;
  margin-bottom: 0.5rem;
}

.floating-card p {
  font-size: 0.9rem;
  margin: 0;
  color: var(--color-text-light);
}

.card-1 {
  top: 20%;
  left: 10%;
  animation-delay: 0s;
}

.card-2 {
  top: 50%;
  right: 15%;
  animation-delay: 0.5s;
}

.card-3 {
  bottom: 10%;
  left: 25%;
  animation-delay: 1s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

.gradient-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.6;
}

.orb-1 {
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, var(--color-primary), transparent);
  top: -100px;
  right: -100px;
}

.orb-2 {
  width: 250px;
  height: 250px;
  background: radial-gradient(circle, var(--color-accent-purple), transparent);
  bottom: -80px;
  left: -50px;
}

@media (max-width: 768px) {
  .hero-content {
    grid-template-columns: 1fr;
  }

  .hero-visual {
    height: 300px;
  }

  .floating-card {
    padding: 1rem;
  }

  .card-emoji {
    font-size: 2rem;
  }

  .hero-buttons {
    flex-direction: column;
  }

  .hero-buttons .btn {
    width: 100%;
  }
}
</style>
