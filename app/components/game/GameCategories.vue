<template>
  <div class="game-categories">
    <button
      v-for="cat in categories"
      :key="cat.name"
      class="category-chip"
      :class="{ active: modelValue === cat.name }"
      @click="$emit('update:modelValue', modelValue === cat.name ? '' : cat.name)"
    >
      <span class="chip-icon">{{ cat.icon }}</span>
      <span class="chip-label">{{ $t(`category_${cat.name.toLowerCase()}`) }}</span>
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{ modelValue: string }>()
defineEmits<{ 'update:modelValue': [value: string] }>()

const categories = [
  { name: 'Action', icon: '⚔️' },
  { name: 'Puzzle', icon: '🧩' },
  { name: 'RPG', icon: '🏰' },
  { name: 'Racing', icon: '🏎️' },
  { name: 'Strategy', icon: '♟️' },
  { name: 'Casual', icon: '🎯' },
  { name: 'Adventure', icon: '🗺️' },
  { name: 'Sports', icon: '⚽' },
]
</script>

<style scoped>
.game-categories {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}

.category-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 1rem;
  font-size: var(--text-sm);
  font-weight: 500;
  border-radius: var(--radius-full);
  background: var(--bg-glass);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
  transition: all var(--transition-fast);
  cursor: pointer;
}

.category-chip:hover {
  border-color: var(--accent-primary);
  color: var(--text-primary);
  background: rgba(139, 92, 246, 0.1);
}

.category-chip.active {
  background: var(--gradient-primary);
  color: white;
  border-color: transparent;
  box-shadow: 0 4px 16px rgba(139, 92, 246, 0.4);
}

.chip-icon {
  font-size: 1rem;
}
</style>
