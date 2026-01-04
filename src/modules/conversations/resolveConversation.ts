import { prisma } from '../../infra/db/prisma.js'
import { normalizePhone } from '../../shared/utils/normalizePhone.js'

export async function resolveConversation(
  tenantId: string,
  userPhone: string,
) {
  const phone = normalizePhone(userPhone)

  return prisma.conversation.upsert({
    where: {
      tenantId_userPhone: {
        tenantId,
        userPhone: phone,
      },
    },
    update: {
      lastMessageAt: new Date(),
    },
    create: {
      tenantId,
      userPhone: phone,
      lastMessageAt: new Date(),
    },
  })
}
