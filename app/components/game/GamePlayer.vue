<template>
  <div class="game-player-wrapper">
    <div class="game-player" :class="{ fullscreen: isFullscreen }">
      <div class="player-header">
        <h2 class="player-title">{{ title }}</h2>
        <div class="player-controls">
          <button class="control-btn" @click="toggleFullscreen" :aria-label="isFullscreen ? 'Exit fullscreen' : 'Fullscreen'">
            {{ isFullscreen ? '⊡' : '⛶' }}
          </button>
        </div>
      </div>
      <div class="player-frame" ref="frameContainer">
        <iframe
          :src="gameUrl"
          :title="title"
          allowfullscreen
          sandbox="allow-scripts allow-same-origin allow-popups"
          loading="lazy"
          class="game-iframe"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  gameUrl: string
  title: string
}>()

const isFullscreen = ref(false)
const frameContainer = ref<HTMLElement | null>(null)

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    frameContainer.value?.requestFullscreen()
    isFullscreen.value = true
  } else {
    document.exitFullscreen()
    isFullscreen.value = false
  }
}

onMounted(() => {
  document.addEventListener('fullscreenchange', () => {
    isFullscreen.value = !!document.fullscreenElement
  })
})
</script>

<style scoped>
.game-player {
  border-radius: var(--radius-xl);
  overflow: hidden;
  background: var(--bg-secondary);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-card);
}

.player-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-md) var(--space-lg);
  background: var(--bg-glass);
  border-bottom: 1px solid var(--border-subtle);
}

.player-title {
  font-size: var(--text-lg);
  font-weight: 700;
}

.player-controls {
  display: flex;
  gap: var(--space-sm);
}

.control-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  font-size: 1.2rem;
  border-radius: var(--radius-md);
  background: var(--bg-glass);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
  transition: all var(--transition-fast);
}

.control-btn:hover {
  color: var(--accent-primary);
  border-color: var(--accent-primary);
  background: rgba(124, 58, 237, 0.1);
}

.player-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #000;
}

.game-iframe {
  width: 100%;
  height: 100%;
  border: none;
}
</style>
