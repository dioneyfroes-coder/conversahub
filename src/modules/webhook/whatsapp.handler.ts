import { Request, Response } from 'express'
import { resolveConversation } from '../conversations/resolveConversation.js'
import { prisma } from '../../infra/db/prisma.js'
import { normalizePhone } from '../../shared/utils/normalizePhone.js'

export async function whatsappWebhookHandler(req: { tenant: any; body: { data: { from: any; to: any; text: any } } }, res: { sendStatus: (arg0: number) => any }) {
  const tenant = req.tenant
  const { from, to, text } = req.body.data

  const conversation = await resolveConversation(
    tenant.id,
    from,
  )

  await prisma.message.create({
    data: {
      tenantId: tenant.id,
      conversationId: conversation.id,
      direction: 'INBOUND',
      senderType: 'USER',
      from,
      to,
      type: 'TEXT',
      content: text,
      rawPayload: req.body,
    },
  })

  return res.sendStatus(200)
}
