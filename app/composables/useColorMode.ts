export const useColorMode = () => {
  const mode = useCookie<'dark' | 'light'>('color-mode', {
    default: () => 'dark',
    maxAge: 60 * 60 * 24 * 365, // 1 year
    watch: true
  })

  useHead({
    htmlAttrs: {
      'data-theme': mode
    }
  })

  const toggle = () => {
    mode.value = mode.value === 'dark' ? 'light' : 'dark'
  }

  const init = () => {
    if (import.meta.client) {
      // Migrate from localStorage to cookie for existing users
      const saved = localStorage.getItem('color-mode') as 'dark' | 'light' | null
      if (saved) {
        if (mode.value !== saved) {
          mode.value = saved
        }
        localStorage.removeItem('color-mode')
      }
    }
  }

  return { mode, toggle, init }
}
