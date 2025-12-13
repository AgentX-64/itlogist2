import { ref, onMounted } from 'vue'

function getCookie(name: string) {
  if (typeof document === 'undefined') return null
  const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'))
  return match ? decodeURIComponent(match[1]) : null
}

function setCookie(name: string, value: string, days = 365) {
  if (typeof document === 'undefined') return
  const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString()
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`
}

export function useTheme() {
  const theme = ref<'light' | 'dark'>('light')

  function applyTheme(value: 'light' | 'dark') {
    const isClient = typeof window !== 'undefined' && typeof document !== 'undefined'
    if (!isClient) return
    if (value === 'dark') document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
    try {
      setCookie('theme', value)
    } catch (e) {
      // ignore cookie errors
    }
  }

  onMounted(() => {
    const isClient = typeof window !== 'undefined' && typeof document !== 'undefined'
    if (!isClient) return
    try {
      const saved = getCookie('theme') as 'light' | 'dark' | null
      if (saved === 'dark' || saved === 'light') {
        theme.value = saved
      } else {
        // detect existing class or prefers-color-scheme
        if (document.documentElement.classList.contains('dark')) theme.value = 'dark'
        else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)
          theme.value = 'dark'
        else theme.value = 'light'
      }
    } catch (e) {
      theme.value = document.documentElement.classList.contains('dark') ? 'dark' : 'light'
    }
    applyTheme(theme.value)
  })

  function toggle() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    applyTheme(theme.value)
  }

  return { theme, toggle }
}
