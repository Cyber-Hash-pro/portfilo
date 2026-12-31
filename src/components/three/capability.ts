interface NavigatorHints {
  connection?: { saveData?: boolean }
  deviceMemory?: number
}

let cachedSupport: boolean | undefined

export function canRenderScene(): boolean {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false

  const { connection, deviceMemory } = navigator as NavigatorHints
  if (connection?.saveData || (deviceMemory !== undefined && deviceMemory < 4)) return false

  if (cachedSupport !== undefined) return cachedSupport

  // Software rendering would block the main thread for seconds, so those machines keep the poster.
  const context = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true })
  context?.getExtension('WEBGL_lose_context')?.loseContext()
  cachedSupport = context !== null
  return cachedSupport
}
