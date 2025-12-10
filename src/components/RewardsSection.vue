<template>
  <section class="rewards-section" id="rewards">
    <div class="container">
      <h2 class="section-title">Système de Récompenses</h2>
      <p class="section-subtitle">
        Gagne des points, débloque des badges et customise ton avatar
      </p>

      <div class="rewards-intro">
        <div class="progress-card">
          <h3>Tes Points Actuels</h3>
          <div class="progress-circle">
            <div class="circle-content">
              <span class="points-value">{{ currentPoints }}</span>
              <span class="points-label">Points</span>
            </div>
          </div>
          <p style="text-align: center; margin-top: 1rem; color: var(--color-text-secondary);">
            Gagne des points en participant aux événements, coworking sessions, et interactions sociales
          </p>
        </div>
      </div>

      <h3 style="text-align: center; margin-top: 3rem; margin-bottom: 2rem; color: var(--color-primary);">
        🎁 Articles Cosmétiques Disponibles
      </h3>

      <div class="rewards-grid">
        <div class="reward-card" v-for="reward in rewards" :key="reward.id">
          <div class="reward-emoji">{{ reward.icon }}</div>
          <h4>{{ reward.name }}</h4>
          <p>{{ reward.description }}</p>
          <div class="reward-footer">
            <span class="reward-price">{{ reward.price }} pts</span>
            <button
              :disabled="currentPoints < reward.price"
              class="btn btn-small"
              :style="{ background: reward.color }"
            >
              {{ currentPoints >= reward.price ? 'Acheter' : 'Points insuffisants' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { rewards } from '../data/mockData'

const currentPoints = ref(1250) // Valeur fictive pour la démo
</script>

<style scoped>
.rewards-section {
  padding: 5rem 0;
}

.section-title {
  text-align: center;
  margin-bottom: 1rem;
}

.section-subtitle {
  text-align: center;
  font-size: 1.1rem;
  color: var(--color-text-secondary);
  margin-bottom: 3rem;
}

.rewards-intro {
  display: flex;
  justify-content: center;
  margin-bottom: 3rem;
}

.progress-card {
  background: var(--color-bg-card);
  border: 2px solid rgba(34, 193, 195, 0.2);
  border-radius: var(--border-radius);
  padding: 2.5rem;
  max-width: 400px;
  text-align: center;
}

.progress-card h3 {
  color: var(--color-primary);
  margin-bottom: 1.5rem;
}

.progress-circle {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(34, 193, 195, 0.1), rgba(99, 102, 241, 0.1));
  border: 3px solid var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
}

.circle-content {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.points-value {
  font-size: 3rem;
  font-weight: 700;
  color: var(--color-primary);
}

.points-label {
  font-size: 1rem;
  color: var(--color-text-secondary);
}

.rewards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.reward-card {
  background: var(--color-bg-card);
  border: 1px solid rgba(34, 193, 195, 0.1);
  border-radius: var(--border-radius);
  padding: 1.5rem;
  transition: all var(--duration-normal);
  display: flex;
  flex-direction: column;
  text-align: center;
}

.reward-card:hover {
  border-color: rgba(34, 193, 195, 0.3);
  box-shadow: var(--shadow-md);
  transform: translateY(-4px);
}

.reward-emoji {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.reward-card h4 {
  margin-bottom: 0.5rem;
  color: var(--color-text-primary);
}

.reward-card p {
  color: var(--color-text-secondary);
  margin: 0.5rem 0 1.5rem 0;
  flex-grow: 1;
  font-size: 0.9rem;
}

.reward-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1rem;
  border-top: 1px solid rgba(34, 193, 195, 0.1);
}

.reward-price {
  font-weight: 700;
  color: var(--color-accent-yellow);
  font-size: 1.1rem;
}

.btn {
  padding: 0.5rem 1rem;
  font-size: 0.85rem;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .rewards-grid {
    grid-template-columns: 1fr;
  }

  .progress-card {
    margin: 0 auto;
  }
}
</style>
