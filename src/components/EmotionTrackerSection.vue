<template>
  <section class="emotion-section" id="emotions">
    <div class="container">
      <h2 class="section-title">Suivi Émotionnel & Bien-être</h2>
      <p class="section-subtitle">
        Nous prenons soin du bien-être mental de chaque étudiant
      </p>

      <div class="emotion-content">
        <div class="emotion-left">
          <h3>Comment ça marche ?</h3>
          <p>
            Chaque jour, les étudiants indiquent leur état émotionnel via une échelle simple et bienveillante. 
            Les écoles obtiennent un tableau de bord agrégé pour identifier les tendances et proposer de l'aide.
          </p>
          <p style="margin-top: 1rem; color: var(--color-primary);">
            <strong>🔒 Confidentialité garantie :</strong> Aucune donnée personnelle ne rend publique l'identité.
          </p>
        </div>

        <div class="emotion-tracker">
          <h3 style="text-align: center; margin-bottom: 2rem;">Et toi, comment te sens-tu aujourd'hui ?</h3>
          <div class="emotion-buttons">
            <button
              v-for="emoji in emotionEmojis"
              :key="emoji.mood"
              @click="selectMood(emoji.mood)"
              :class="{ active: selectedMood === emoji.mood }"
              class="mood-btn"
              :title="emoji.label"
            >
              <span class="emoji">{{ emoji.emoji }}</span>
              <span class="label">{{ emoji.label }}</span>
            </button>
          </div>

          <div v-if="selectedMood" class="feedback-message">
            <p><strong>Merci pour ton retour ! 💙</strong></p>
            <p>{{ emotionFeedback }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { emotionEmojis, emotionMessages } from '../data/mockData'

const selectedMood = ref(null)

const emotionFeedback = computed(() => {
  return emotionMessages[selectedMood.value] || ''
})

function selectMood(mood) {
  selectedMood.value = mood
}
</script>

<style scoped>
.emotion-section {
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

.emotion-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
}

.emotion-left h3 {
  color: var(--color-primary);
  margin-bottom: 1rem;
}

.emotion-left p {
  color: var(--color-text-secondary);
  line-height: 1.8;
}

.emotion-tracker {
  background: var(--color-bg-card);
  border: 2px solid rgba(34, 193, 195, 0.2);
  border-radius: var(--border-radius);
  padding: 2rem;
}

.emotion-buttons {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.mood-btn {
  background: var(--color-bg-card-light);
  border: 2px solid rgba(34, 193, 195, 0.2);
  color: var(--color-text-light);
  padding: 1rem;
  border-radius: 10px;
  cursor: pointer;
  transition: all var(--duration-normal);
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 1rem;
  font-family: 'Poppins', sans-serif;
}

.mood-btn:hover {
  border-color: var(--color-primary);
  background: rgba(34, 193, 195, 0.05);
}

.mood-btn.active {
  background: linear-gradient(135deg, rgba(34, 193, 195, 0.2), rgba(99, 102, 241, 0.2));
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.emoji {
  font-size: 1.8rem;
}

.label {
  font-weight: 600;
}

.feedback-message {
  background: linear-gradient(135deg, rgba(34, 193, 195, 0.1), rgba(99, 102, 241, 0.1));
  border-left: 4px solid var(--color-primary);
  padding: 1.5rem;
  border-radius: 8px;
  margin-top: 1.5rem;
  animation: slideInUp 0.5s ease-out;
}

.feedback-message p {
  margin: 0.5rem 0;
  color: var(--color-text-light);
}

.feedback-message strong {
  color: var(--color-primary);
}

@media (max-width: 768px) {
  .emotion-content {
    grid-template-columns: 1fr;
  }

  .emotion-buttons {
    flex-direction: row;
    flex-wrap: wrap;
  }

  .mood-btn {
    flex: 1;
    min-width: 100px;
    flex-direction: column;
    padding: 1rem 0.5rem;
  }

  .label {
    font-size: 0.75rem;
  }
}
</style>
