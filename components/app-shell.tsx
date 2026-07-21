'use client'

import { BarChart3, BookMarked, CreditCard, Home, Languages, LogOut, MessageCircle, Settings } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Logo } from './logo'
import { cn } from '@/lib/utils'

const items = [{href:'/dashboard',label:'Início',icon:Home},{href:'/conversa',label:'Conversar',icon:MessageCircle},{href:'/tradutor',label:'Tradutor',icon:Languages},{href:'/revisao',label:'Revisão',icon:BookMarked},{href:'/progresso',label:'Progresso',icon:BarChart3},{href:'/planos',label:'Planos',icon:CreditCard}]

export function AppShell({children}:{children:React.ReactNode}) {
 const pathname=usePathname()
 return <div className="min-h-screen md:flex"><aside className="hidden w-64 shrink-0 flex-col border-r bg-card p-5 md:flex"><Logo/><nav className="mt-10 flex flex-1 flex-col gap-1">{items.map(({href,label,icon:Icon})=><Link key={href} href={href} className={cn('flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground',pathname===href&&'bg-muted text-primary')}><Icon size={19}/>{label}</Link>)}</nav><div className="flex flex-col gap-1 border-t pt-4"><Link href="/configuracoes" className="flex items-center gap-3 px-3 py-2 text-sm text-muted-foreground"><Settings size={18}/>Configurações</Link><Link href="/" className="flex items-center gap-3 px-3 py-2 text-sm text-muted-foreground"><LogOut size={18}/>Sair</Link></div></aside><div className="min-w-0 flex-1 pb-20 md:pb-0"><header className="flex h-16 items-center justify-between border-b bg-card px-5 md:px-8"><div className="md:hidden"><Logo/></div><p className="hidden text-sm text-muted-foreground md:block">Seu espaço de prática</p><div className="flex items-center gap-3"><span className="hidden rounded-full bg-muted px-3 py-1.5 text-xs font-semibold text-primary sm:block">Plano grátis</span><span className="flex size-9 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">A</span></div></header>{children}</div><nav className="fixed inset-x-0 bottom-0 z-20 flex justify-around border-t bg-card p-2 md:hidden">{items.slice(0,5).map(({href,label,icon:Icon})=><Link key={href} href={href} className={cn('flex min-w-14 flex-col items-center gap-1 rounded-lg p-2 text-[10px] text-muted-foreground',pathname===href&&'text-primary')}><Icon size={20}/>{label}</Link>)}</nav></div>
}
