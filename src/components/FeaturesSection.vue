<template>
  <section class="features-section" id="features">
    <div class="container">
      <h2 class="section-title">Les 6 Piliers d'Unisphere</h2>
      <p class="section-subtitle">Une solution complète pour un campus virtuel engageant</p>
      
      <div class="features-grid">
        <div class="feature-card" v-for="feature in features" :key="feature.id">
          <div class="feature-icon">{{ feature.icon }}</div>
          <h3>{{ feature.title }}</h3>
          <p>{{ feature.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { features } from '../data/mockData'
</script>

<style scoped>
.features-section {
  padding: 5rem 0;
  position: relative;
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

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.feature-card {
  background: var(--color-bg-card);
  border: 1px solid rgba(34, 193, 195, 0.1);
  border-radius: var(--border-radius);
  padding: 2.5rem;
  transition: all var(--duration-normal);
  display: flex;
  flex-direction: column;
}

.feature-card:hover {
  border-color: rgba(34, 193, 195, 0.3);
  box-shadow: var(--shadow-md);
  transform: translateY(-8px);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  display: inline-block;
  width: fit-content;
}

.feature-card h3 {
  margin-bottom: 1rem;
  color: var(--color-primary);
}

.feature-card p {
  color: var(--color-text-secondary);
  margin: 0;
  flex-grow: 1;
}

@media (max-width: 768px) {
  .features-grid {
    grid-template-columns: 1fr;
  }
}
</style>
