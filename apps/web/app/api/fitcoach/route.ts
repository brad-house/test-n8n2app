import { callWorkflow } from '@/lib/n8n'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const data = await callWorkflow('N8N_WEBHOOK_FITCOACH', body)
    return Response.json(data)
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error'
    return Response.json({ error: message }, { status: 500 })
  }
}
