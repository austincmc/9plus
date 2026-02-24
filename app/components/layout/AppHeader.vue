<template>
  <header class="app-header" :class="{ scrolled: isScrolled }">
    <nav class="container header-nav">
      <NuxtLink :to="localePath('/')" class="logo" aria-label="Anineplus Home">
        <span class="logo-icon">🎮</span>
        <span class="logo-text">
          <span class="logo-name">Anineplus</span>
          <span class="logo-tag">Game Hub</span>
        </span>
      </NuxtLink>

      <ul class="nav-links" :class="{ open: mobileMenu }">
        <li v-for="link in navLinks" :key="link.to">
          <NuxtLink :to="link.to" class="nav-link" @click="mobileMenu = false">
            <span class="nav-icon">{{ link.icon }}</span>
            {{ link.label }}
          </NuxtLink>
        </li>
      </ul>

      <div class="header-actions">
        <SearchBar />
        <LanguageSwitcher />
        <button class="theme-toggle" @click="toggle" :aria-label="mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'">
          <span class="theme-icon">{{ mode === 'dark' ? '☀️' : '🌙' }}</span>
        </button>
        <button class="mobile-toggle" @click="mobileMenu = !mobileMenu" aria-label="Toggle menu">
          <span class="hamburger" :class="{ active: mobileMenu }">
            <span></span><span></span><span></span>
          </span>
        </button>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
const mobileMenu = ref(false)
const isScrolled = ref(false)
const { mode, toggle, init } = useColorMode()

const navLinks = computed(() => [
  { to: localePath('/games'), label: t('popular_games'), icon: '🕹️' },
  { to: localePath('/about'), label: t('about'), icon: '✨' },
  { to: localePath('/contact'), label: t('contact'), icon: '📬' },
])

const { t } = useI18n()
const localePath = useLocalePath()

onMounted(() => {
  init()
  const onScroll = () => {
    isScrolled.value = window.scrollY > 20
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  onUnmounted(() => window.removeEventListener('scroll', onScroll))
})
</script>

<style scoped>
.app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: var(--z-sticky);
  background: color-mix(in srgb, var(--bg-primary), transparent 25%);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid transparent;
  transition: all var(--transition-base);
  height: 72px;
}

.app-header.scrolled {
  background: color-mix(in srgb, var(--bg-primary), transparent 8%);
  border-bottom-color: var(--border-subtle);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
}

.header-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
  gap: var(--space-xl);
}

/* Logo */
.logo {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  text-decoration: none;
  flex-shrink: 0;
}

.logo-icon {
  font-size: 1.75rem;
  filter: drop-shadow(0 0 10px rgba(139, 92, 246, 0.6));
}

.logo-text {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.logo-name {
  font-family: var(--font-heading);
  font-weight: 800;
  font-size: var(--text-lg);
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.logo-tag {
  font-size: var(--text-xs);
  color: var(--text-secondary);
  font-weight: 500;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

/* Nav Links */
.nav-links {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
}

.nav-link {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  padding: 0.5rem 1rem;
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--text-secondary);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}

.nav-link:hover {
  color: var(--text-primary);
  background: var(--bg-glass-hover);
}

.nav-link.router-link-active {
  color: var(--accent-primary);
  background: rgba(139, 92, 246, 0.12);
}

.nav-icon {
  font-size: 1rem;
}

/* ===== Actions ===== */
.header-actions {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.theme-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: var(--radius-md);
  background: var(--bg-glass);
  border: 1px solid var(--border-subtle);
  transition: all var(--transition-fast);
  cursor: pointer;
}

.theme-toggle:hover {
  border-color: var(--accent-primary);
  background: rgba(139, 92, 246, 0.12);
  transform: scale(1.05);
}

.theme-icon {
  font-size: 1.1rem;
}

/* Mobile toggle */
.mobile-toggle {
  display: none;
  padding: 0.5rem;
}

.hamburger {
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 22px;
}

.hamburger span {
  display: block;
  height: 2px;
  background: var(--text-primary);
  border-radius: 2px;
  transition: all var(--transition-fast);
}

.hamburger.active span:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.hamburger.active span:nth-child(2) {
  opacity: 0;
}

.hamburger.active span:nth-child(3) {
  transform: rotate(-45deg) translate(5px, -5px);
}

/* ===== Mobile ===== */
@media (max-width: 768px) {
  .nav-links {
    position: fixed;
    top: 72px;
    left: 0;
    right: 0;
    bottom: 0;
    flex-direction: column;
    justify-content: flex-start;
    padding: var(--space-xl);
    gap: var(--space-sm);
    background: color-mix(in srgb, var(--bg-primary), transparent 3%);
    backdrop-filter: blur(20px);
    transform: translateX(100%);
    transition: transform var(--transition-base);
  }

  .nav-links.open {
    transform: translateX(0);
  }

  .nav-link {
    font-size: var(--text-lg);
    padding: 0.75rem 1.25rem;
    width: 100%;
  }

  .mobile-toggle {
    display: block;
  }
}
</style>
