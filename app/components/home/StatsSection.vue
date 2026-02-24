<template>
  <section class="section stats-section">
    <div class="container">
      <div class="stats-grid">
        <div v-for="(stat, i) in stats" :key="stat.label" class="stat-card glass-card" :style="{ animationDelay: `${i * 100}ms` }">
          <span class="stat-icon">{{ stat.icon }}</span>
          <div class="stat-value neon-text">{{ stat.value }}</div>
          <div class="stat-label">{{ stat.label }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const stats = [
  { icon: '🎮', value: '500+', label: 'Games Available' },
  { icon: '🌍', value: '1M+', label: 'Total Plays' },
  { icon: '👥', value: '10K+', label: 'Active Players' },
  { icon: '⭐', value: '4.7', label: 'Avg Rating' },
]
</script>

<style scoped>
.stats-section {
  position: relative;
}

.stats-section::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent, rgba(124, 58, 237, 0.03), transparent);
  pointer-events: none;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-lg);
}

.stat-card {
  text-align: center;
  padding: var(--space-2xl) var(--space-lg);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-sm);
  animation: fadeInUp 0.6s ease forwards;
  opacity: 0;
}

.stat-icon {
  font-size: 2.5rem;
  margin-bottom: var(--space-xs);
}

.stat-value {
  font-family: var(--font-heading);
  font-size: var(--text-4xl);
  font-weight: 800;
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.stat-label {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  font-weight: 500;
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .stats-grid {
    grid-template-columns: 1fr 1fr;
    gap: var(--space-md);
  }

  .stat-card {
    padding: var(--space-lg) var(--space-md);
  }

  .stat-value {
    font-size: var(--text-2xl);
  }
}
</style>
