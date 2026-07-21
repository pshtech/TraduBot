'use client'

import { useState } from 'react'

type Props = { plan: 'monthly' | 'yearly'; children: React.ReactNode; className?: string }
export function SubscribeButton({ plan, children, className }: Props) {
  const [loading, setLoading] = useState(false)
  async function subscribe() {
    setLoading(true)
    try {
      const response = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ plan }) })
      const data = await response.json()
      if (!response.ok || !data.url) throw new Error()
      window.location.assign(data.url)
    } catch {
      alert('Não foi possível abrir o checkout. Tente novamente.')
      setLoading(false)
    }
  }
  return <button type="button" onClick={subscribe} disabled={loading} className={className}>{loading ? 'Abrindo checkout…' : children}</button>
}
