import { Tenant } from '@prisma/client'

declare global {
  namespace Express {
    interface Request {
      tenant?: Tenant
    }
  }
}

export {}
// Extensão da interface Request do Express para incluir a propriedade 'tenant' do tipo Tenant.
