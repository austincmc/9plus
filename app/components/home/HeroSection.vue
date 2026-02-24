<template>
  <section class="hero">
    <!-- Animated background -->
    <div class="hero-bg">
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="orb orb-3"></div>
      <div class="grid-lines"></div>
    </div>

    <div class="container hero-content">
      <div class="hero-text animate-fade-in-up">
        <span class="hero-badge badge">🎮 {{ t('welcome') }}</span>
        <h1 class="hero-title">
          {{ t('hero_title').split('.')[0] }}.
          <span class="gradient-text">{{ t('hero_title').split('.')[1] || '' }}</span>
        </h1>
        <p class="hero-desc">
          {{ t('hero_subtitle') }}
        </p>
        <div class="hero-actions">
          <NuxtLink :to="localePath('/games')" class="btn btn-primary btn-lg">
            <span>🕹️</span> {{ t('play_now') }}
          </NuxtLink>
          <NuxtLink :to="localePath('/about')" class="btn btn-secondary btn-lg">
             {{ t('see_all') }} →
          </NuxtLink>
        </div>
      </div>

      <div class="hero-visual animate-fade-in delay-300">
        <div class="hero-card-stack">
          <div class="floating-card card-1">
            <span class="fc-icon">🏰</span>
            <span class="fc-label">{{ t('category_rpg') }}</span>
          </div>
          <div class="floating-card card-2">
            <span class="fc-icon">⚔️</span>
            <span class="fc-label">{{ t('category_action') }}</span>
          </div>
          <div class="floating-card card-3">
            <span class="fc-icon">🧩</span>
            <span class="fc-label">{{ t('category_puzzle') }}</span>
          </div>
          <div class="floating-card card-4">
            <span class="fc-icon">🏎️</span>
            <span class="fc-label">{{ t('category_racing') }}</span>
          </div>
          <div class="hero-center-circle">
            <span class="center-icon">🎮</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
</script>

<style scoped>
.hero {
  position: relative;
  min-height: calc(100vh - 72px);
  display: flex;
  align-items: center;
  overflow: hidden;
  padding: var(--space-3xl) 0;
}

/* Animated background */
.hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
}

.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.4;
}

.orb-1 {
  width: 500px;
  height: 500px;
  background: var(--accent-primary);
  top: -100px;
  right: -100px;
  animation: float 8s ease-in-out infinite;
}

.orb-2 {
  width: 400px;
  height: 400px;
  background: var(--accent-pink);
  bottom: -80px;
  left: -80px;
  animation: float 10s ease-in-out infinite reverse;
}

.orb-3 {
  width: 300px;
  height: 300px;
  background: var(--accent-secondary);
  top: 40%;
  left: 50%;
  animation: float 12s ease-in-out infinite;
}

.grid-lines {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(139, 92, 246, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(139, 92, 246, 0.04) 1px, transparent 1px);
  background-size: 60px 60px;
}

.hero-content {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3xl);
  align-items: center;
}

.hero-text {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.hero-badge {
  align-self: flex-start;
  font-size: var(--text-sm);
}

.hero-title {
  font-size: var(--text-6xl);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.03em;
}

.gradient-text {
  background: var(--gradient-hero);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  background-size: 200% 200%;
  animation: gradient-shift 4s ease infinite;
}

.hero-desc {
  font-size: var(--text-lg);
  color: var(--text-secondary);
  line-height: 1.7;
  max-width: 480px;
}

.hero-actions {
  display: flex;
  gap: var(--space-md);
  margin-top: var(--space-sm);
}

.btn-lg {
  padding: 0.875rem 2rem;
  font-size: var(--text-base);
}

/* Hero visual */
.hero-visual {
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-card-stack {
  position: relative;
  width: 340px;
  height: 340px;
}

.floating-card {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  padding: 1rem 1.25rem;
  border-radius: var(--radius-lg);
  background: var(--bg-glass);
  backdrop-filter: blur(12px);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-card);
  animation: float 4s ease-in-out infinite;
}

.card-1 { top: 0; left: 10%; animation-delay: 0s; }
.card-2 { top: 15%; right: 0; animation-delay: 1s; }
.card-3 { bottom: 15%; left: 0; animation-delay: 2s; }
.card-4 { bottom: 0; right: 10%; animation-delay: 3s; }

.fc-icon {
  font-size: 2rem;
}

.fc-label {
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--text-secondary);
}

.hero-center-circle {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: var(--gradient-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-glow-lg);
  animation: pulse-glow 3s ease-in-out infinite;
}

.center-icon {
  font-size: 2.5rem;
}

@media (max-width: 768px) {
  .hero {
    min-height: auto;
    padding: var(--space-2xl) 0;
  }

  .hero-content {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .hero-text {
    align-items: center;
  }

  .hero-title {
    font-size: var(--text-4xl);
  }

  .hero-desc {
    font-size: var(--text-base);
  }

  .hero-actions {
    justify-content: center;
    flex-wrap: wrap;
  }

  .hero-visual {
    display: none;
  }
}
</style>
