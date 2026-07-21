import { generateText } from 'ai'
import { z } from 'zod'

const requestSchema = z.object({ message:z.string().trim().min(1).max(2000), language:z.string().max(20), level:z.string().max(30) })

export async function POST(request:Request){
  const parsed=requestSchema.safeParse(await request.json())
  if(!parsed.success) return Response.json({error:'Mensagem inválida.'},{status:400})
  const {message,language,level}=parsed.data
  try {
    const result = await generateText({model:'google/gemini-2.5-flash',system:`Você é um tutor de ${language} para uma pessoa brasileira de nível ${level}. Responda principalmente no idioma estudado, com naturalidade e de forma breve. Depois, inclua exatamente as seções em português: "### Insight", "### Forma mais natural" e "### Vocabulário útil". Corrija com gentileza, explique apenas o essencial e termine com uma pergunta para continuar a conversa.`,prompt:message})
    return new Response(result.text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
  } catch {
    return Response.json({ error: 'O tutor está temporariamente indisponível. Verifique a ativação do AI Gateway.' }, { status: 503 })
  }
}
