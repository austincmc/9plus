<template>
  <div class="games-page">
    <div class="container">
      <!-- Page Header -->
      <div class="page-header">
        <h1 class="page-title">{{ $t('games_title') }}</h1>
        <p class="page-subtitle">{{ $t('games_subtitle', { total: total }) }}</p>
      </div>

      <!-- Filters -->
      <div class="filters-bar glass-card">
        <div class="search-filter">
          <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
          </svg>
          <input
            v-model="searchQuery"
            type="text"
            :placeholder="$t('games_search_ph')"
            class="search-input"
          />
        </div>
        <div class="sort-filter">
          <select v-model="sortBy" class="sort-select">
            <option value="">{{ $t('games_sort_all') }}</option>
            <option value="popular">{{ $t('games_sort_pop') }}</option>
            <option value="rating">{{ $t('games_sort_rate') }}</option>
            <option value="newest">{{ $t('games_sort_new') }}</option>
          </select>
        </div>
      </div>

      <!-- Categories -->
      <GameCategories v-model="selectedCategory" />

      <!-- Results -->
      <div class="results-section">
        <LoadingSpinner v-if="status === 'pending'" :text="$t('games_loading')" />
        <template v-else-if="games.length">
          <div class="results-count">
            <span>{{ $t('games_found', { count: games.length }) }}</span>
          </div>
          <GameGrid :games="games" />
        </template>
        <div v-else class="empty-state">
          <span class="empty-icon">🎮</span>
          <h3>{{ $t('games_no_games') }}</h3>
          <p>{{ $t('games_no_games_desc') }}</p>
          <button class="btn btn-secondary" @click="clearFilters">{{ $t('games_clear_filters') }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'All Games | Anineplus Game Hub' })

const route = useRoute()
const searchQuery = ref((route.query.q as string) || '')
const selectedCategory = ref((route.query.category as string) || '')
const sortBy = ref((route.query.sort as string) || '')

const queryParams = computed(() => ({
  ...(searchQuery.value && { q: searchQuery.value }),
  ...(selectedCategory.value && { category: selectedCategory.value }),
  ...(sortBy.value && { sort: sortBy.value }),
}))

const { data, status } = await useFetch('/api/games', {
  query: queryParams,
  watch: [queryParams],
})

const games = computed(() => data.value?.games || [])
const total = computed(() => data.value?.total || 0)

function clearFilters() {
  searchQuery.value = ''
  selectedCategory.value = ''
  sortBy.value = ''
}
</script>

<style scoped>
.games-page {
  padding: var(--space-2xl) 0 var(--space-4xl);
}

.page-header {
  margin-bottom: var(--space-xl);
}

.page-title {
  font-size: var(--text-4xl);
  font-weight: 800;
  margin-bottom: var(--space-xs);
}

.page-subtitle {
  font-size: var(--text-lg);
  color: var(--text-secondary);
}

/* Filters */
.filters-bar {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-lg);
  margin-bottom: var(--space-lg);
}

.search-filter {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  flex: 1;
}

.search-filter .search-icon {
  color: var(--text-tertiary);
  flex-shrink: 0;
}

.search-filter .search-input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  font-size: var(--text-base);
  color: var(--text-primary);
}

.search-filter .search-input::placeholder {
  color: var(--text-tertiary);
}

.sort-select {
  background: var(--bg-glass);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 0.5rem 1rem;
  color: var(--text-primary);
  font-size: var(--text-sm);
  outline: none;
  cursor: pointer;
  transition: border-color var(--transition-fast);
}

.sort-select:focus {
  border-color: var(--accent-primary);
}

.sort-select option {
  background: var(--bg-secondary);
}

/* Results */
.results-section {
  margin-top: var(--space-xl);
}

.results-count {
  margin-bottom: var(--space-lg);
  font-size: var(--text-sm);
  color: var(--text-secondary);
}

/* Empty state */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-md);
  padding: var(--space-4xl) 0;
  text-align: center;
}

.empty-icon {
  font-size: 4rem;
  opacity: 0.4;
}

.empty-state h3 {
  font-size: var(--text-xl);
  color: var(--text-primary);
}

.empty-state p {
  color: var(--text-secondary);
  font-size: var(--text-sm);
}

@media (max-width: 640px) {
  .filters-bar {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
