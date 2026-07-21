import { AuthForm } from '@/components/auth-form'
import { Logo } from '@/components/logo'

export default function SignInPage() {
  return <main className="flex min-h-screen"><section className="flex flex-1 flex-col p-6 md:p-10"><Logo/><div className="mx-auto my-auto w-full max-w-sm py-12"><p className="font-medium text-primary">Bem-vindo ao TraduBot</p><h1 className="mt-2 font-serif text-4xl font-medium">Continue sua jornada.</h1><AuthForm/></div></section><section className="hidden flex-1 items-end bg-foreground p-12 text-background lg:flex"><blockquote className="max-w-lg font-serif text-4xl leading-snug">“A confiança para falar nasce de um lugar seguro para praticar.”</blockquote></section></main>
}
