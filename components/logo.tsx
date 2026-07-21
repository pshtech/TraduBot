import { MessageCircleMore } from 'lucide-react'
import Link from 'next/link'

export function Logo() {
  return <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight"><span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground"><MessageCircleMore size={20} aria-hidden="true" /></span><span className="text-xl">Tradu<span className="text-primary">Bot</span></span></Link>
}
