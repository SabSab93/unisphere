<template>
  <section class="miniworld-section" id="miniworld">
    <div class="container">
      <h2 class="section-title">Ton Campus Virtuel 🏫</h2>
      <p class="section-subtitle">Explore le campus et interagis avec d'autres étudiants</p>

      <div class="miniworld-container">
        <!-- Zone du jeu -->
        <div class="game-viewport">
          <!-- Arrière-plan selon la salle actuelle -->
          <div :class="['game-world', `room-${currentRoom}`]">
            <!-- SALLE EXTÉRIEURE -->
            <template v-if="currentRoom === 'outside'">
              <!-- Bâtiment école -->
              <div class="building">
                <div class="building-roof"></div>
                <div class="building-body">
                  <div class="column column-left"></div>
                  <div class="windows-section">
                    <div v-for="i in 4" :key="`win-${i}`" class="window"></div>
                  </div>
                  <div class="column column-right"></div>
                </div>
                <div class="door"></div>
              </div>

              <!-- Éléments de décoration -->
              <div class="tree tree-left"></div>
              <div class="tree tree-right"></div>
              <div class="bench"></div>
              <div class="grass"></div>
            </template>

            <!-- SALLE INTÉRIEURE (classe) -->
            <template v-if="currentRoom === 'classroom'">
              <div class="classroom-background">
                <div class="classroom-wall"></div>
                <div class="board"></div>
                <div v-for="i in 3" :key="`desk-${i}`" class="desk" :style="{ left: `${100 + i * 120}px` }"></div>
                <div class="plants plants-left"></div>
                <div class="plants plants-right"></div>
              </div>
            </template>
          </div>

          <!-- Joueur (avatar) -->
          <div
            class="player"
            :style="{
              left: player.x + 'px',
              top: player.y + 'px'
            }"
          >
            <span class="player-emoji">{{ player.emoji }}</span>
            <span class="player-name">Toi</span>
          </div>

          <!-- PNJ (autre étudiant) - visible uniquement en classe -->
          <div
            v-if="currentRoom === 'classroom'"
            class="npc"
            :style="{
              left: npc.x + 'px',
              top: npc.y + 'px'
            }"
          >
            <span class="npc-emoji">{{ npc.emoji }}</span>
            <span class="npc-name">Alex</span>
          </div>

          <!-- Indicateur de porte/portail -->
          <div
            v-if="currentRoom === 'outside'"
            class="portal door-in"
            title="Entre dans la classe"
          ></div>
          <div
            v-if="currentRoom === 'classroom'"
            class="portal door-out"
            title="Retour à l'extérieur"
          ></div>
        </div>

        <!-- UI et Contrôles -->
        <div class="game-ui">
          <div class="room-info">
            <h3>📍 {{ currentRoomLabel }}</h3>
            <p>Utilise les flèches du clavier pour te déplacer</p>
            <p v-if="currentRoom === 'classroom'" style="color: var(--color-primary); margin-top: 0.5rem;">
              💡 Approche-toi d'Alex pour discuter !
            </p>
          </div>

          <!-- Chat avec PNJ -->
          <div v-if="showChat" class="chat-box">
            <div class="chat-header">
              <span>💬 Conversation avec Alex</span>
              <button @click="showChat = false" class="close-btn">✕</button>
            </div>
            <div class="chat-messages">
              <div v-for="(msg, idx) in chatMessages" :key="idx" :class="['message', msg.from]">
                <p><strong v-if="msg.from === 'npc'">Alex :</strong> {{ msg.text }}</p>
              </div>
            </div>
            <div class="chat-input">
              <input
                v-model="playerMessage"
                type="text"
                placeholder="Tape ton message..."
                @keyup.enter="sendMessage"
              />
              <button @click="sendMessage" class="btn btn-small">Envoyer</button>
            </div>
          </div>

          <!-- Indicateur de proximité -->
          <div v-if="currentRoom === 'classroom'" class="proximity-indicator">
            <div class="proximity-bar">
              <div :style="{ width: proximityPercent + '%' }" class="proximity-fill"></div>
            </div>
            <span class="proximity-text">
              Distance : {{ Math.round(distanceToNpc) }}px
              <span v-if="isNearNpc" style="color: var(--color-primary); margin-left: 0.5rem;">
                ✨ Appuie sur ENTRÉE pour discuter
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { npcMessages } from '../data/mockData'

// État du joueur
const player = ref({
  x: 150,
  y: 200,
  emoji: '👩'
})

// État du PNJ
const npc = ref({
  x: 350,
  y: 250,
  emoji: '👨'
})

// État du jeu
const currentRoom = ref('outside')
const showChat = ref(false)
const chatMessages = ref([])
const playerMessage = ref('')

// Constantes
const PLAYER_SPEED = 15
const ROOM_WIDTH = 600
const ROOM_HEIGHT = 400
const DETECTION_RADIUS = 80
const PORTAL_OUTSIDE = { x: 450, y: 320, size: 40 }
const PORTAL_CLASSROOM = { x: 50, y: 320, size: 40 }

// Mouvements des touches
const keysPressed = ref({})

// Calcul labels
const currentRoomLabel = computed(() => {
  return currentRoom.value === 'outside' ? '🌳 Extérieur du Campus' : '📚 Salle de Classe'
})

// Distance et proximité NPC
const distanceToNpc = computed(() => {
  if (currentRoom.value !== 'classroom') return Infinity
  const dx = player.value.x - npc.value.x
  const dy = player.value.y - npc.value.y
  return Math.sqrt(dx * dx + dy * dy)
})

const isNearNpc = computed(() => distanceToNpc.value < DETECTION_RADIUS)

const proximityPercent = computed(() => {
  const dist = distanceToNpc.value
  return Math.max(0, Math.min(100, 100 - (dist / DETECTION_RADIUS) * 100))
})

// Mouvements du joueur
function handleKeyDown(e) {
  keysPressed.value[e.key.toLowerCase()] = true

  // Touche ENTRÉE pour discuter
  if (e.key === 'Enter' && isNearNpc.value && currentRoom.value === 'classroom') {
    if (!showChat.value) {
      showChat.value = true
      chatMessages.value = [
        { from: 'npc', text: npcMessages[Math.floor(Math.random() * npcMessages.length)] }
      ]
    }
  }
}

function handleKeyUp(e) {
  keysPressed.value[e.key.toLowerCase()] = false
}

function updatePlayerPosition() {
  let newX = player.value.x
  let newY = player.value.y

  if (keysPressed.value['arrowup'] || keysPressed.value['w']) {
    newY = Math.max(0, newY - PLAYER_SPEED)
  }
  if (keysPressed.value['arrowdown'] || keysPressed.value['s']) {
    newY = Math.min(ROOM_HEIGHT - 40, newY + PLAYER_SPEED)
  }
  if (keysPressed.value['arrowleft'] || keysPressed.value['a']) {
    newX = Math.max(0, newX - PLAYER_SPEED)
  }
  if (keysPressed.value['arrowright'] || keysPressed.value['d']) {
    newX = Math.min(ROOM_WIDTH - 40, newX + PLAYER_SPEED)
  }

  player.value.x = newX
  player.value.y = newY

  // Détection portails
  checkPortals()
}

function checkPortals() {
  const dist = (x1, y1, x2, y2) => Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2)

  if (currentRoom.value === 'outside') {
    const distToPortal = dist(player.value.x, player.value.y, PORTAL_OUTSIDE.x, PORTAL_OUTSIDE.y)
    if (distToPortal < PORTAL_OUTSIDE.size) {
      currentRoom.value = 'classroom'
      player.value.x = 80
      player.value.y = 200
      showChat.value = false
      chatMessages.value = []
    }
  } else if (currentRoom.value === 'classroom') {
    const distToPortal = dist(player.value.x, player.value.y, PORTAL_CLASSROOM.x, PORTAL_CLASSROOM.y)
    if (distToPortal < PORTAL_CLASSROOM.size) {
      currentRoom.value = 'outside'
      player.value.x = 400
      player.value.y = 200
      showChat.value = false
      chatMessages.value = []
    }
  }
}

function sendMessage() {
  if (playerMessage.value.trim()) {
    chatMessages.value.push({ from: 'player', text: playerMessage.value })
    playerMessage.value = ''

    // Réponse du PNJ après un délai court
    setTimeout(() => {
      const randomResponse = npcMessages[Math.floor(Math.random() * npcMessages.length)]
      chatMessages.value.push({ from: 'npc', text: randomResponse })
    }, 300)
  }
}

// Game loop
let gameLoopInterval

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown)
  window.addEventListener('keyup', handleKeyUp)
  gameLoopInterval = setInterval(updatePlayerPosition, 50)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)
  window.removeEventListener('keyup', handleKeyUp)
  clearInterval(gameLoopInterval)
})
</script>

<style scoped>
.miniworld-section {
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
  margin-bottom: 2rem;
}

.miniworld-container {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 2rem;
  align-items: start;
}

.game-viewport {
  position: relative;
  width: 100%;
  max-width: 600px;
  height: 400px;
  background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
  border: 3px solid var(--color-primary);
  border-radius: var(--border-radius);
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(34, 193, 195, 0.3);
}

.game-world {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
}

/* SALLE EXTÉRIEURE */
.room-outside {
  background: linear-gradient(180deg, #87ceeb 0%, #e0f6ff 100%);
}

.building {
  position: absolute;
  left: 350px;
  top: 100px;
  width: 180px;
  height: 200px;
}

.building-roof {
  position: absolute;
  width: 0;
  height: 0;
  border-left: 90px solid transparent;
  border-right: 90px solid transparent;
  border-bottom: 60px solid #8b4513;
  top: -60px;
  left: 0;
}

.building-body {
  position: absolute;
  width: 100%;
  height: 160px;
  background: #deb887;
  display: flex;
  align-items: center;
  justify-content: space-around;
  border: 3px solid #8b4513;
  top: 0;
  left: 0;
}

.column {
  width: 20px;
  height: 100%;
  background: #c0a080;
  border-radius: 5px;
}

.windows-section {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
  margin: 0 20px;
}

.window {
  width: 40px;
  height: 35px;
  background: #87ceeb;
  border: 2px solid #333;
  border-radius: 3px;
  box-shadow: inset 0 0 10px rgba(0, 0, 0, 0.3);
}

.door {
  position: absolute;
  width: 50px;
  height: 80px;
  background: #654321;
  border: 2px solid #333;
  border-radius: 5px 5px 0 0;
  left: 65px;
  bottom: 0;
}

.tree {
  position: absolute;
  width: 30px;
  height: 100px;
}

.tree::before {
  content: '';
  position: absolute;
  width: 30px;
  height: 50px;
  background: #228b22;
  border-radius: 50%;
  top: 0;
  left: 0;
}

.tree::after {
  content: '';
  position: absolute;
  width: 8px;
  height: 50px;
  background: #8b4513;
  top: 50px;
  left: 11px;
}

.tree-left {
  left: 50px;
  top: 80px;
}

.tree-right {
  right: 50px;
  top: 150px;
}

.bench {
  position: absolute;
  width: 80px;
  height: 20px;
  background: #8b4513;
  border-radius: 5px;
  left: 150px;
  bottom: 50px;
  box-shadow: 0 3px 0 #654321;
}

.grass {
  position: absolute;
  width: 100%;
  height: 100px;
  background: linear-gradient(to bottom, #32cd32 0%, #228b22 100%);
  bottom: 0;
  left: 0;
}

/* SALLE DE CLASSE */
.room-classroom {
  background: linear-gradient(180deg, #e8dcc8 0%, #f0e6d2 100%);
}

.classroom-background {
  position: relative;
  width: 100%;
  height: 100%;
}

.classroom-wall {
  position: absolute;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #e8dcc8 0%, #f0e6d2 100%);
  border-right: 3px solid #8b7355;
}

.board {
  position: absolute;
  width: 250px;
  height: 120px;
  background: #1a1a2e;
  left: 30px;
  top: 40px;
  border-radius: 5px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
}

.desk {
  position: absolute;
  width: 80px;
  height: 50px;
  background: #d2b48c;
  border: 2px solid #8b7355;
  border-radius: 3px;
  top: 200px;
}

.desk::before {
  content: '';
  position: absolute;
  width: 70px;
  height: 3px;
  background: #8b7355;
  bottom: 8px;
  left: 5px;
}

.plants {
  position: absolute;
  width: 30px;
  height: 80px;
}

.plants::before {
  content: '🌿';
  position: absolute;
  font-size: 2.5rem;
  top: 0;
  left: 0;
}

.plants-left {
  left: 20px;
  top: 200px;
}

.plants-right {
  right: 20px;
  top: 150px;
}

/* Personnages et objets */
.player, .npc {
  position: absolute;
  width: 40px;
  height: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: none;
  z-index: 10;
}

.player-emoji, .npc-emoji {
  font-size: 1.8rem;
}

.player-name, .npc-name {
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--color-text-primary);
  text-shadow: 0 0 3px black;
  margin-top: -2px;
}

.portal {
  position: absolute;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(34, 193, 195, 0.6), rgba(34, 193, 195, 0.2));
  border: 2px solid var(--color-primary);
  animation: pulse 1.5s infinite;
  z-index: 5;
}

.door-in {
  left: 450px;
  top: 320px;
}

.door-out {
  left: 50px;
  top: 320px;
}

@keyframes pulse {
  0%, 100% {
    box-shadow: 0 0 10px var(--color-primary);
  }
  50% {
    box-shadow: 0 0 20px var(--color-primary);
  }
}

/* UI du jeu */
.game-ui {
  background: var(--color-bg-card);
  border: 1px solid rgba(34, 193, 195, 0.2);
  border-radius: var(--border-radius);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  height: fit-content;
}

.room-info {
  background: rgba(34, 193, 195, 0.1);
  padding: 1rem;
  border-radius: 8px;
  border-left: 3px solid var(--color-primary);
}

.room-info h3 {
  margin-bottom: 0.5rem;
  color: var(--color-primary);
}

.room-info p {
  font-size: 0.9rem;
  color: var(--color-text-secondary);
  margin: 0.3rem 0;
}

.chat-box {
  background: var(--color-bg-card-light);
  border: 1px solid rgba(34, 193, 195, 0.2);
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  max-height: 350px;
}

.chat-header {
  background: linear-gradient(135deg, rgba(34, 193, 195, 0.2), rgba(99, 102, 241, 0.2));
  padding: 0.75rem;
  border-bottom: 1px solid rgba(34, 193, 195, 0.2);
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--color-primary);
}

.close-btn {
  background: none;
  border: none;
  color: var(--color-text-secondary);
  cursor: pointer;
  font-size: 1rem;
  transition: color var(--duration-normal);
}

.close-btn:hover {
  color: var(--color-primary);
}

.chat-messages {
  flex-grow: 1;
  overflow-y: auto;
  padding: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.message {
  padding: 0.6rem;
  border-radius: 6px;
  font-size: 0.85rem;
  animation: slideInUp 0.3s ease-out;
}

.message p {
  margin: 0;
  color: var(--color-text-primary);
}

.message.player {
  background: linear-gradient(135deg, rgba(34, 193, 195, 0.2), rgba(99, 102, 241, 0.1));
  align-self: flex-end;
  max-width: 85%;
}

.message.npc {
  background: rgba(34, 193, 195, 0.1);
  align-self: flex-start;
  max-width: 85%;
}

.message.npc p strong {
  color: var(--color-primary);
}

.chat-input {
  display: flex;
  gap: 0.5rem;
  padding: 0.75rem;
  border-top: 1px solid rgba(34, 193, 195, 0.2);
  background: var(--color-bg-card);
}

.chat-input input {
  flex-grow: 1;
  background: var(--color-bg-card-light);
  border: 1px solid rgba(34, 193, 195, 0.2);
  color: var(--color-text-primary);
  padding: 0.5rem;
  border-radius: 4px;
  font-family: 'Inter', sans-serif;
  font-size: 0.85rem;
}

.chat-input input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 8px rgba(34, 193, 195, 0.3);
}

.chat-input button {
  padding: 0.5rem 1rem;
}

.proximity-indicator {
  background: rgba(34, 193, 195, 0.1);
  padding: 0.75rem;
  border-radius: 8px;
  border: 1px solid rgba(34, 193, 195, 0.2);
}

.proximity-bar {
  width: 100%;
  height: 6px;
  background: var(--color-bg-card-light);
  border-radius: 3px;
  overflow: hidden;
  margin-bottom: 0.5rem;
}

.proximity-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-primary), var(--color-accent-purple));
  transition: width 0.05s linear;
}

.proximity-text {
  font-size: 0.8rem;
  color: var(--color-text-secondary);
}

@media (max-width: 968px) {
  .miniworld-container {
    grid-template-columns: 1fr;
  }

  .game-ui {
    max-width: 600px;
  }
}

@media (max-width: 768px) {
  .game-viewport {
    height: 300px;
    max-width: 100%;
  }
}
</style>
