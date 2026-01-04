import { prisma } from '../dist/infra/db/prisma.js'

async function main() {
  await prisma.tenant.create({
    data: {
      name: 'Tenant Teste',
      whatsAppNumbers: {
        create: {
          phone: '5511999999999',
        },
      },
    },
  })
}

main()
  .then(() => {
    console.log('Seed OK')
  })
  .catch(console.error)
  .finally(() => prisma.$disconnect())
