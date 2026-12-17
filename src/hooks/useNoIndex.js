import { useEffect } from 'react'

/**
 * Marks private or non-indexable routes (login, register, checkout, order confirmation, internal search)
 * with `<meta name="robots" content="noindex, nofollow" />` while mounted.
 */
export function useNoIndex() {
  useEffect(() => {
    let meta = document.querySelector('meta[name="robots"]')
    const existed = Boolean(meta)
    const prevContent = meta ? meta.getAttribute('content') : ''

    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'robots'
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', 'noindex, nofollow')

    return () => {
      if (existed && prevContent !== null) {
        meta.setAttribute('content', prevContent)
      } else if (!existed && meta.parentNode) {
        meta.parentNode.removeChild(meta)
      }
    }
  }, [])
}
