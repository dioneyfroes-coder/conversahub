import { prisma } from '../../infra/db/prisma.js'
import { normalizePhone } from '../../shared/utils/normalizePhone.js'

export async function resolveTenantByWhatsAppNumber(rawPhone: string) {
  const phone = normalizePhone(rawPhone)

  const wa = await prisma.whatsAppNumber.findUnique({
    where: { phone },
    include: { tenant: true },
  })

  if (!wa) {
    console.error('NUMEROS CADASTRADOS:', await prisma.whatsAppNumber.findMany())
    throw new Error(`Tenant não encontrado`)
  }


  return wa.tenant
};

