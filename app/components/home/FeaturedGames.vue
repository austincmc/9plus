<template>
  <section class="section featured-section">
    <div class="container">
      <div class="section-header">
        <div>
          <h2 class="section-title">🔥 Featured Games</h2>
          <p class="section-subtitle">Hand-picked favorites our players love</p>
        </div>
        <NuxtLink to="/games?featured=true" class="btn btn-secondary btn-sm">
          View All →
        </NuxtLink>
      </div>

      <div class="featured-carousel" v-if="games.length">
        <div class="carousel-track" ref="track">
          <NuxtLink 
            v-for="game in games" 
            :key="game.id" 
            :to="`/games/${game.slug}`" 
            class="featured-card glass-card"
          >
            <div class="fc-image">
              <img :src="game.thumbnail" :alt="game.title" loading="lazy" />
              <div class="fc-overlay">
                <span class="play-icon">▶</span>
              </div>
              <CategoryBadge :label="game.category" class="fc-badge" />
            </div>
            <div class="fc-info">
              <h3 class="fc-title">{{ game.title }}</h3>
              <div class="fc-meta">
                <span class="fc-rating"><span class="stars">★</span> {{ game.rating.toFixed(1) }}</span>
                <span class="fc-plays">{{ formatPlays(game.plays) }} plays</span>
              </div>
            </div>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { data } = await useFetch('/api/games', { query: { featured: 'true' } })
const games = computed(() => data.value?.games || [])

function formatPlays(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M'
  if (n >= 1_000) return (n / 1_000).toFixed(1) + 'K'
  return n.toString()
}
</script>

<style scoped>
.section-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: var(--space-xl);
  gap: var(--space-md);
}

.btn-sm {
  padding: 0.5rem 1.25rem;
  font-size: var(--text-xs);
}

/* Carousel */
.featured-carousel {
  position: relative;
  overflow: hidden;
  margin: 0 calc(var(--container-padding) * -1);
  padding: 0 var(--container-padding);
}

.carousel-track {
  display: flex;
  gap: var(--space-lg);
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  -ms-overflow-style: none;
  padding-bottom: var(--space-sm);
}

.carousel-track::-webkit-scrollbar { display: none; }

.featured-card {
  flex: 0 0 300px;
  scroll-snap-align: start;
  border-radius: var(--radius-lg);
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  transition: all var(--transition-base);
}

.featured-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-glow);
}

.fc-image {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.fc-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-slow);
}

.featured-card:hover .fc-image img {
  transform: scale(1.06);
}

.fc-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(10, 10, 26, 0.4);
  opacity: 0;
  transition: opacity var(--transition-base);
}

.featured-card:hover .fc-overlay {
  opacity: 1;
}

.play-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: var(--gradient-primary);
  color: white;
  font-size: 1.1rem;
  box-shadow: var(--shadow-glow);
}

.fc-badge {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
}

.fc-info {
  padding: var(--space-md);
}

.fc-title {
  font-size: var(--text-base);
  font-weight: 700;
  margin-bottom: var(--space-xs);
}

.fc-meta {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  font-size: var(--text-xs);
  color: var(--text-secondary);
}

.fc-rating {
  display: flex;
  align-items: center;
  gap: 0.2rem;
  font-weight: 600;
}

.fc-rating .stars {
  color: var(--accent-orange);
}

@media (max-width: 768px) {
  .featured-card {
    flex: 0 0 260px;
  }

  .section-header {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
