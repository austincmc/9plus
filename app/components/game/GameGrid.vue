<template>
  <div class="game-grid">
    <GameCard v-for="game in games" :key="game.id" :game="game" />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  games: Array<{
    id: string
    slug: string
    title: string
    description: string
    thumbnail: string
    category: string
    rating: number
    plays: number
    isFeatured: boolean
    isNew: boolean
  }>
}>()
</script>

<style scoped>
.game-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: var(--space-lg);
}

@media (max-width: 640px) {
  .game-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: var(--space-md);
  }
}
</style>
