<template>
  <div class="language-switcher">
    <button 
      class="lang-btn" 
      @click="toggleDropdown" 
      v-click-outside="closeDropdown"
      :aria-label="t('language')"
    >
      <span class="lang-icon">🌐</span>
      <span class="current-lang">{{ currentLocaleName }}</span>
    </button>
    
    <transition name="fade-slide">
      <div v-if="isOpen" class="lang-dropdown">
        <button
          v-for="locale in locales"
          :key="locale.code"
          class="lang-option"
          :class="{ active: locale.code === currentLocale }"
          @click="changeLocale(locale.code)"
        >
          <span class="lang-name">{{ locale.name }}</span>
          <span v-if="locale.code === currentLocale" class="active-check">✓</span>
        </button>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
const { t, locale, locales, setLocale } = useI18n()
const isOpen = ref(false)

const currentLocale = computed(() => locale.value)
const currentLocaleName = computed(() => {
  const l = locales.value.find((loc: any) => loc.code === locale.value)
  return l ? l.name : locale.value
})

const toggleDropdown = () => {
  isOpen.value = !isOpen.value
}

const closeDropdown = () => {
  isOpen.value = false
}

const changeLocale = async (code: string | any) => {
  await setLocale(code)
  closeDropdown()
}

// Simple click outside directive
const vClickOutside = {
  mounted(el: any, binding: any) {
    el.clickOutsideEvent = (event: any) => {
      if (!(el === event.target || el.contains(event.target))) {
        binding.value(event)
      }
    }
    document.addEventListener("click", el.clickOutsideEvent)
  },
  unmounted(el: any) {
    document.removeEventListener("click", el.clickOutsideEvent)
  }
}
</script>

<style scoped>
.language-switcher {
  position: relative;
}

.lang-btn {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  padding: 0.5rem 0.75rem;
  border-radius: var(--radius-md);
  background: var(--bg-glass);
  border: 1px solid var(--border-subtle);
  color: var(--text-primary);
  font-size: var(--text-sm);
  font-weight: 500;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.lang-btn:hover {
  border-color: var(--accent-primary);
  background: var(--bg-glass-hover);
}

.lang-icon {
  font-size: 1.1rem;
}

.current-lang {
  display: inline-block;
}

.lang-dropdown {
  position: absolute;
  top: calc(100% + 0.5rem);
  right: 0;
  width: 160px;
  background: var(--bg-primary);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-xl);
  backdrop-filter: blur(20px);
  padding: 0.5rem;
  z-index: 100;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.lang-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.625rem 0.875rem;
  border-radius: var(--radius-md);
  border: none;
  background: transparent;
  color: var(--text-secondary);
  font-size: var(--text-sm);
  font-weight: 500;
  cursor: pointer;
  transition: all var(--transition-fast);
  text-align: left;
}

.lang-option:hover {
  background: var(--bg-glass-hover);
  color: var(--text-primary);
}

.lang-option.active {
  background: rgba(139, 92, 246, 0.1);
  color: var(--accent-primary);
}

.active-check {
  font-weight: bold;
}

/* Animations */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.2s ease;
}

.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

@media (max-width: 768px) {
  .current-lang {
    display: none;
  }
}
</style>
