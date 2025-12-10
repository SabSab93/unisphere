<template>
  <div class="app">
    <Navbar />
    
    <main>
      <LandingHero />
      <ProblemSection />
      <FeaturesSection />
      <EmotionTrackerSection />
      <EventsSection />
      <RewardsSection />
      <MiniWorld />
    </main>
    
    <Footer />
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
import LandingHero from './components/LandingHero.vue'
import ProblemSection from './components/ProblemSection.vue'
import FeaturesSection from './components/FeaturesSection.vue'
import EmotionTrackerSection from './components/EmotionTrackerSection.vue'
import EventsSection from './components/EventsSection.vue'
import RewardsSection from './components/RewardsSection.vue'
import MiniWorld from './components/MiniWorld.vue'
import Footer from './components/Footer.vue'
</script>

<style>
#app {
  width: 100%;
  min-height: 100vh;
}
</style>
