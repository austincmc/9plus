<template>
  <div class="search-bar" :class="{ focused: isFocused }">
    <svg class="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
      <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
    </svg>
    <input
      v-model="query"
      type="text"
      :placeholder="$t('search_placeholder')"
      class="search-input"
      @focus="isFocused = true"
      @blur="isFocused = false"
      @keyup.enter="handleSearch"
    />
    <button v-if="query" class="search-clear" @click="query = ''" aria-label="Clear search">✕</button>
  </div>
</template>

<script setup lang="ts">
const query = defineModel<string>({ default: '' })
const isFocused = ref(false)
const router = useRouter()

function handleSearch() {
  if (query.value.trim()) {
    router.push({ path: '/games', query: { q: query.value.trim() } })
  }
}
</script>

<style scoped>
.search-bar {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: 0.5rem 0.875rem;
  background: var(--bg-glass);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-full);
  transition: all var(--transition-fast);
  min-width: 180px;
  max-width: 280px;
}

.search-bar.focused {
  border-color: var(--accent-primary);
  background: rgba(139, 92, 246, 0.12);
  box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.15);
}

.search-icon {
  color: var(--text-tertiary);
  flex-shrink: 0;
  transition: color var(--transition-fast);
}

.search-bar.focused .search-icon {
  color: var(--accent-primary);
}

.search-input {
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  font-size: var(--text-sm);
  color: var(--text-primary);
  min-width: 0;
}

.search-input::placeholder {
  color: var(--text-tertiary);
}

.search-clear {
  font-size: 0.7rem;
  color: var(--text-tertiary);
  padding: 2px;
  transition: color var(--transition-fast);
}

.search-clear:hover {
  color: var(--text-primary);
}

@media (max-width: 768px) {
  .search-bar {
    display: none;
  }
}
</style>
