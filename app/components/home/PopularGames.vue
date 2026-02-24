<template>
  <section class="section popular-section">
    <div class="container">
      <div class="section-header">
        <div>
          <h2 class="section-title">🏆 {{ t('popular_games') }}</h2>
          <p class="section-subtitle">{{ t('trending_now') }}</p>
        </div>
        <NuxtLink :to="localePath('/games?sort=popular')" class="btn btn-secondary btn-sm">
          {{ t('see_all') }} →
        </NuxtLink>
      </div>

      <GameGrid :games="topGames" />
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const { data } = await useFetch('/api/games', { query: { sort: 'popular' } })
const topGames = computed(() => (data.value?.games || []).slice(0, 8))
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

@media (max-width: 768px) {
  .section-header {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
