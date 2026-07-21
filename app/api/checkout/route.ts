import Stripe from 'stripe'
import { z } from 'zod'

const schema = z.object({ plan: z.enum(['monthly', 'yearly']) })
const plans = {
  monthly: { name: 'TraduBot Ilimitado Mensal', amount: 1990, interval: 'month' as const },
  yearly: { name: 'TraduBot Ilimitado Anual', amount: 19900, interval: 'year' as const },
}

export async function POST(request: Request) {
  const secretKey = process.env.STRIPE_SECRET_KEY
  if (!secretKey) return Response.json({ error: 'Stripe não configurado.' }, { status: 503 })
  const stripe = new Stripe(secretKey)
  const parsed = schema.safeParse(await request.json())
  if (!parsed.success) return Response.json({ error: 'Plano inválido.' }, { status: 400 })
  const plan = plans[parsed.data.plan]
  const origin = new URL(request.url).origin
  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    line_items: [{ price_data: { currency: 'brl', unit_amount: plan.amount, recurring: { interval: plan.interval }, product_data: { name: plan.name } }, quantity: 1 }],
    success_url: `${origin}/dashboard?assinatura=sucesso`,
    cancel_url: `${origin}/planos?assinatura=cancelada`,
  })
  return Response.json({ url: session.url })
}
