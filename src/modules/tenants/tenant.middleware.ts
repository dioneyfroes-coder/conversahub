import { Request, Response, NextFunction } from 'express'
import { resolveTenantByWhatsAppNumber } from './resolveTenant.js'

export async function tenantMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const phone = (req.body as any)?.data?.to;

    if (!phone) {
      return res.status(400).json({
        error: 'Número do WhatsApp não encontrado na requisição.',
      })
    }

    const tenant = await resolveTenantByWhatsAppNumber(phone);
    console.log('PHONE RAW:', req.body?.data?.to);


    // anexar no request
    ;(req as any).tenant = tenant

    next()
  } catch (err) {
    next(err)
  }
}
