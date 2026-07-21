'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'

export function AuthForm() {
  const router = useRouter()
  const [mode, setMode] = useState<'sign-in' | 'sign-up'>('sign-in')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setError('')
    const data = new FormData(event.currentTarget)
    const email = String(data.get('email')); const password = String(data.get('password')); const name = String(data.get('name') || 'Estudante')
    const result = mode === 'sign-in' ? await authClient.signIn.email({ email, password }) : await authClient.signUp.email({ email, password, name })
    if (result.error) { setError(result.error.message || 'Não foi possível continuar.'); setLoading(false); return }
    router.push('/dashboard'); router.refresh()
  }
  return <><form onSubmit={submit} className="mt-8 flex flex-col gap-5">{mode === 'sign-up' && <label className="flex flex-col gap-2 text-sm font-medium">Nome<input name="name" required className="rounded-xl border bg-card px-4 py-3.5" /></label>}<label className="flex flex-col gap-2 text-sm font-medium">E-mail<input name="email" type="email" required placeholder="voce@exemplo.com" className="rounded-xl border bg-card px-4 py-3.5" /></label><label className="flex flex-col gap-2 text-sm font-medium">Senha<input name="password" type="password" required minLength={8} placeholder="Mínimo de 8 caracteres" className="rounded-xl border bg-card px-4 py-3.5" /></label>{error && <p role="alert" className="text-sm text-destructive">{error}</p>}<button disabled={loading} className="rounded-full bg-primary px-5 py-3.5 text-center font-semibold text-primary-foreground">{loading ? 'Aguarde…' : mode === 'sign-in' ? 'Entrar' : 'Criar conta grátis'}</button></form><button type="button" onClick={() => setMode(mode === 'sign-in' ? 'sign-up' : 'sign-in')} className="mt-6 w-full text-center text-sm font-semibold text-primary">{mode === 'sign-in' ? 'Ainda não tenho uma conta' : 'Já tenho uma conta'}</button></>
}
