<template>
  <span class="category-badge" :style="badgeStyle">
    <span class="badge-icon">{{ icon }}</span>
    {{ $t(`category_${label.toLowerCase()}`) }}
  </span>
</template>

<script setup lang="ts">
const props = defineProps<{
  label: string
  icon?: string
  color?: string
}>()

const categoryColors: Record<string, string> = {
  action: '#ef4444',
  puzzle: '#f59e0b',
  rpg: '#8b5cf6',
  racing: '#06b6d4',
  strategy: '#10b981',
  casual: '#ec4899',
  adventure: '#6366f1',
  sports: '#14b8a6',
}

const badgeStyle = computed(() => {
  const color = props.color || categoryColors[props.label.toLowerCase()] || '#7c3aed'
  return {
    '--badge-color': color,
    background: `${color}18`,
    borderColor: `${color}30`,
    color: color,
  }
})

const categoryIcons: Record<string, string> = {
  action: '⚔️',
  puzzle: '🧩',
  rpg: '🏰',
  racing: '🏎️',
  strategy: '♟️',
  casual: '🎯',
  adventure: '🗺️',
  sports: '⚽',
}

const icon = computed(() => props.icon || categoryIcons[props.label.toLowerCase()] || '🎮')
</script>

<style scoped>
.category-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.3rem 0.75rem;
  font-size: var(--text-xs);
  font-weight: 600;
  border-radius: var(--radius-full);
  border: 1px solid;
  transition: all var(--transition-fast);
  cursor: default;
  white-space: nowrap;
}

.badge-icon {
  font-size: 0.75rem;
}
</style>
