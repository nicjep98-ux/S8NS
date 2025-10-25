export function track(event: string, params: Record<string, any> = {}) {
  if (typeof window === 'undefined') return
  ;(window as any).dataLayer = (window as any).dataLayer || []
  ;(window as any).dataLayer.push({ event, ...params })
  if (typeof (window as any).fbq === 'function') {
    ;(window as any).fbq('trackCustom', event, params)
  }
}
