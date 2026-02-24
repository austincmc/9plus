<template>
  <div class="game-detail-page" v-if="game">
    <div class="container">
      <!-- Breadcrumb -->
      <nav class="breadcrumb">
        <NuxtLink to="/">Home</NuxtLink>
        <span class="sep">/</span>
        <NuxtLink to="/games">Games</NuxtLink>
        <span class="sep">/</span>
        <span class="current">{{ game.title }}</span>
      </nav>

      <!-- Game Player -->
      <GamePlayer :game-url="game.gameUrl" :title="game.title" />

      <!-- Game Info -->
      <div class="game-info-grid">
        <div class="game-details">
          <div class="info-header">
            <div>
              <CategoryBadge :label="game.category" />
              <h1 class="game-title">{{ game.title }}</h1>
            </div>
            <div class="game-stats">
              <div class="stat-item">
                <span class="stars">★</span>
                <span class="stat-value">{{ game.rating.toFixed(1) }}</span>
              </div>
              <div class="stat-item">
                <span>👁️</span>
                <span class="stat-value">{{ formatPlays(game.plays) }}</span>
              </div>
            </div>
          </div>

          <p class="game-description">{{ game.description }}</p>

          <div class="game-tags">
            <span class="tag"># {{ game.category.toLowerCase() }}</span>
            <span class="tag"># h5game</span>
            <span class="tag"># browser</span>
            <span class="tag"># instant</span>
          </div>

          <!-- Share -->
          <div class="share-section">
            <span class="share-label">Share:</span>
            <div class="share-buttons">
              <button class="share-btn" @click="copyLink" aria-label="Copy link">
                {{ copied ? '✅' : '🔗' }}
              </button>
              <a :href="`https://twitter.com/intent/tweet?text=Play ${game.title} on Anineplus!&url=${currentUrl}`" target="_blank" class="share-btn" aria-label="Share on Twitter">
                𝕏
              </a>
              <a :href="`https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`" target="_blank" class="share-btn" aria-label="Share on Facebook">
                f
              </a>
            </div>
          </div>
        </div>

        <!-- Related Games -->
        <aside class="related-section">
          <h3 class="related-title">Related Games</h3>
          <div class="related-list">
            <NuxtLink 
              v-for="rg in relatedGames" 
              :key="rg.id" 
              :to="`/games/${rg.slug}`" 
              class="related-card glass-card"
            >
              <img :src="rg.thumbnail" :alt="rg.title" loading="lazy" class="related-thumb" />
              <div class="related-info">
                <span class="related-name">{{ rg.title }}</span>
                <span class="related-meta"><span class="stars">★</span> {{ rg.rating.toFixed(1) }}</span>
              </div>
            </NuxtLink>
          </div>
        </aside>
      </div>
    </div>
  </div>

  <!-- 404 -->
  <div v-else class="container not-found">
    <h1>Game Not Found</h1>
    <p>Sorry, we couldn't find this game.</p>
    <NuxtLink to="/games" class="btn btn-primary">Browse Games</NuxtLink>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const slug = route.params.slug as string

const { data } = await useFetch('/api/games')
const allGames = computed(() => data.value?.games || [])

const game = computed(() => allGames.value.find((g: any) => g.slug === slug))

const relatedGames = computed(() => {
  if (!game.value) return []
  return allGames.value
    .filter((g: any) => g.category === game.value!.category && g.slug !== slug)
    .slice(0, 4)
})

const currentUrl = computed(() => typeof window !== 'undefined' ? window.location.href : '')
const copied = ref(false)

async function copyLink() {
  try {
    await navigator.clipboard.writeText(currentUrl.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {}
}

function formatPlays(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M'
  if (n >= 1_000) return (n / 1_000).toFixed(1) + 'K'
  return n.toString()
}

useHead({
  title: computed(() => game.value ? `${game.value.title} | Anineplus Game Hub` : 'Game Not Found'),
})

useSeoMeta({
  ogTitle: computed(() => game.value?.title || 'Game Not Found'),
  description: computed(() => game.value?.description || ''),
  ogDescription: computed(() => game.value?.description || ''),
  ogImage: computed(() => game.value?.thumbnail || ''),
})
</script>

<style scoped>
.game-detail-page {
  padding: var(--space-xl) 0 var(--space-4xl);
}

/* Breadcrumb */
.breadcrumb {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-bottom: var(--space-lg);
  font-size: var(--text-sm);
  color: var(--text-tertiary);
}

.breadcrumb a {
  color: var(--text-secondary);
  transition: color var(--transition-fast);
}

.breadcrumb a:hover {
  color: var(--accent-primary);
}

.breadcrumb .sep {
  opacity: 0.4;
}

.breadcrumb .current {
  color: var(--text-primary);
  font-weight: 500;
}

/* Info Grid */
.game-info-grid {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: var(--space-2xl);
  margin-top: var(--space-xl);
}

.info-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-md);
  margin-bottom: var(--space-lg);
}

.game-title {
  font-size: var(--text-3xl);
  font-weight: 800;
  margin-top: var(--space-sm);
}

.game-stats {
  display: flex;
  gap: var(--space-lg);
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  font-size: var(--text-sm);
}

.stat-value {
  font-weight: 700;
}

.game-description {
  font-size: var(--text-base);
  color: var(--text-secondary);
  line-height: 1.8;
  margin-bottom: var(--space-lg);
}

.game-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
  margin-bottom: var(--space-xl);
}

.tag {
  padding: 0.3rem 0.75rem;
  font-size: var(--text-xs);
  border-radius: var(--radius-full);
  background: var(--bg-glass);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
}

/* Share */
.share-section {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.share-label {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  font-weight: 500;
}

.share-buttons {
  display: flex;
  gap: var(--space-sm);
}

.share-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: var(--radius-md);
  background: var(--bg-glass);
  border: 1px solid var(--border-subtle);
  font-size: 0.9rem;
  color: var(--text-secondary);
  text-decoration: none;
  transition: all var(--transition-fast);
}

.share-btn:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
  background: rgba(124, 58, 237, 0.1);
}

/* Related Games */
.related-title {
  font-size: var(--text-lg);
  font-weight: 700;
  margin-bottom: var(--space-lg);
}

.related-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.related-card {
  display: flex;
  gap: var(--space-md);
  padding: var(--space-sm);
  border-radius: var(--radius-md);
  text-decoration: none;
  color: inherit;
}

.related-thumb {
  width: 80px;
  height: 60px;
  object-fit: cover;
  border-radius: var(--radius-sm);
}

.related-info {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.2rem;
}

.related-name {
  font-size: var(--text-sm);
  font-weight: 600;
}

.related-meta {
  font-size: var(--text-xs);
  color: var(--text-secondary);
}

/* Not found */
.not-found {
  text-align: center;
  padding: var(--space-4xl) 0;
}

.not-found h1 {
  font-size: var(--text-3xl);
  margin-bottom: var(--space-md);
}

.not-found p {
  color: var(--text-secondary);
  margin-bottom: var(--space-xl);
}

@media (max-width: 768px) {
  .game-info-grid {
    grid-template-columns: 1fr;
  }

  .info-header {
    flex-direction: column;
  }
}
</style>
