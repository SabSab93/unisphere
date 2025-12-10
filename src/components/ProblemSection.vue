<template>
  <section class="problem-section" id="problem">
    <div class="container">
      <h2 class="section-title">Le Problème : L'isolement en Formation à Distance</h2>
      <p class="section-subtitle">
        Les écoles privées et campus numériques font face à des enjeux majeurs
      </p>
      
      <div class="problem-grid">
        <div class="problem-card" v-for="problem in problems" :key="problem.icon">
          <div class="problem-icon">{{ problem.icon }}</div>
          <h3>{{ problem.title }}</h3>
          <p>{{ problem.description }}</p>
        </div>
      </div>

      <div class="impact-box">
        <h3>Conséquences Directes pour les Écoles :</h3>
        <ul class="impact-list">
          <li>📊 Taux d'abandon jusqu'à 30% plus élevé</li>
          <li>😞 Satisfaction étudiants compromise</li>
          <li>⭐ E-réputation endommagée (avis négatifs, bouche-à-oreille)</li>
          <li>💰 Perte de revenus et difficultés de recrutement</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup>
import { problemPoints } from '../data/mockData'

const problems = problemPoints
</script>

<style scoped>
.problem-section {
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

.problem-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.problem-card {
  background: var(--color-bg-card);
  border: 1px solid rgba(34, 193, 195, 0.1);
  border-radius: var(--border-radius);
  padding: 2rem;
  text-align: center;
  transition: all var(--duration-normal);
}

.problem-card:hover {
  border-color: rgba(34, 193, 195, 0.3);
  box-shadow: var(--shadow-md);
  transform: translateY(-4px);
}

.problem-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.problem-card h3 {
  margin-bottom: 1rem;
  color: var(--color-primary);
}

.problem-card p {
  color: var(--color-text-secondary);
  margin: 0;
}

.impact-box {
  background: linear-gradient(135deg, rgba(34, 193, 195, 0.1) 0%, rgba(99, 102, 241, 0.1) 100%);
  border: 1px solid rgba(34, 193, 195, 0.2);
  border-radius: var(--border-radius);
  padding: 2.5rem;
  margin-top: 3rem;
}

.impact-box h3 {
  margin-bottom: 1.5rem;
  color: var(--color-primary);
}

.impact-list {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.impact-list li {
  font-size: 1.05rem;
  color: var(--color-text-light);
  padding-left: 1rem;
}

@media (max-width: 768px) {
  .problem-grid {
    grid-template-columns: 1fr;
  }

  .impact-list {
    grid-template-columns: 1fr;
  }
}
</style>
