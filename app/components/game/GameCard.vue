<template>
  <NuxtLink :to="localePath(`/games/${game.slug}`)" class="game-card glass-card hover-lift">
    <div class="card-image">
      <img :src="game.thumbnail" :alt="game.title" loading="lazy" />
      <div class="card-overlay">
        <span class="play-btn">▶</span>
      </div>
      <span v-if="game.isNew" class="new-badge">{{ t('new_arrivals').split(' ')[1] || 'NEW' }}</span>
    </div>
    <div class="card-body">
      <CategoryBadge :label="game.category" />
      <h3 class="card-title">{{ game.title }}</h3>
      <p class="card-desc">{{ game.description }}</p>
      <div class="card-footer">
        <div class="card-rating">
          <span class="stars">★</span>
          <span>{{ game.rating.toFixed(1) }}</span>
        </div>
        <div class="card-plays">
          {{ formatPlays(game.plays) }} {{ t('play_now').toLowerCase() }}
        </div>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
defineProps<{
  game: {
    slug: string
    title: string
    description: string
    thumbnail: string
    category: string
    rating: number
    plays: number
    isFeatured: boolean
    isNew: boolean
  }
}>()

function formatPlays(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M'
  if (n >= 1_000) return (n / 1_000).toFixed(1) + 'K'
  return n.toString()
}
</script>

<style scoped>
.game-card {
  display: flex;
  flex-direction: column;
  border-radius: var(--radius-lg);
  overflow: hidden;
  text-decoration: none;
  color: inherit;
}

.card-image {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-slow);
}

.game-card:hover .card-image img {
  transform: scale(1.08);
}

.card-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(5, 5, 8, 0.6);
  opacity: 0;
  transition: opacity var(--transition-base);
}

.game-card:hover .card-overlay {
  opacity: 1;
}

.play-btn {
  width: 52px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: var(--gradient-primary);
  font-size: 1.25rem;
  color: white;
  box-shadow: var(--shadow-glow);
  transform: scale(0.8);
  transition: transform var(--transition-spring);
}

.game-card:hover .play-btn {
  transform: scale(1);
}

.new-badge {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  padding: 0.2rem 0.6rem;
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  border-radius: var(--radius-full);
  background: var(--accent-pink);
  color: white;
  box-shadow: 0 4px 12px rgba(244, 63, 94, 0.5);
}

.card-body {
  padding: var(--space-md);
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  flex: 1;
}

.card-title {
  font-size: var(--text-base);
  font-weight: 700;
  margin-top: var(--space-xs);
  line-height: 1.3;
}

.card-desc {
  font-size: var(--text-xs);
  color: var(--text-secondary);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  padding-top: var(--space-sm);
  border-top: 1px solid var(--border-subtle);
  font-size: var(--text-xs);
}

.card-rating {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-weight: 600;
}

.card-rating .stars {
  color: var(--accent-orange);
}

.card-plays {
  color: var(--text-tertiary);
}
</style>
