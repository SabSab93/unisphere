<template>
  <section class="events-section" id="events">
    <div class="container">
      <h2 class="section-title">Événements & Coworking</h2>
      <p class="section-subtitle">
        Une vie de campus riche : sessions virtuelles, ateliers, rencontres IRL
      </p>

      <div class="events-grid">
        <div class="event-card" v-for="event in events" :key="event.id">
          <div class="event-header">
            <span class="event-icon">{{ event.icon }}</span>
            <span :class="['event-type', event.type === 'Virtuel' ? 'virtual' : 'irl']">
              {{ event.type }}
            </span>
          </div>
          <h3>{{ event.title }}</h3>
          <p>{{ event.description }}</p>
          <div class="event-footer">
            <span class="event-date">📅 {{ event.date }}</span>
            <span class="event-reward">{{ event.reward }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { events } from '../data/mockData'
</script>

<style scoped>
.events-section {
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

.events-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

.event-card {
  background: var(--color-bg-card);
  border: 1px solid rgba(34, 193, 195, 0.1);
  border-radius: var(--border-radius);
  padding: 1.5rem;
  transition: all var(--duration-normal);
  display: flex;
  flex-direction: column;
}

.event-card:hover {
  border-color: rgba(34, 193, 195, 0.3);
  box-shadow: var(--shadow-md);
  transform: translateY(-4px);
}

.event-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.event-icon {
  font-size: 2rem;
}

.event-type {
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
}

.event-type.virtual {
  background: rgba(34, 193, 195, 0.2);
  color: var(--color-primary);
}

.event-type.irl {
  background: rgba(251, 191, 36, 0.2);
  color: var(--color-accent-yellow);
}

.event-card h3 {
  margin-bottom: 0.5rem;
  color: var(--color-text-primary);
}

.event-card p {
  color: var(--color-text-secondary);
  margin: 0.5rem 0 1.5rem 0;
  flex-grow: 1;
}

.event-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1rem;
  border-top: 1px solid rgba(34, 193, 195, 0.1);
  font-size: 0.9rem;
}

.event-date {
  color: var(--color-text-secondary);
}

.event-reward {
  color: var(--color-accent-yellow);
  font-weight: 600;
}

@media (max-width: 768px) {
  .events-grid {
    grid-template-columns: 1fr;
  }
}
</style>
