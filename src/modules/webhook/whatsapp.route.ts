import { Router } from 'express';
import { tenantMiddleware } from '../tenants/tenant.middleware.js';
import { whatsappWebhookHandler } from './whatsapp.handler.js';

const router = Router()

router.post(
  '/webhook/whatsapp',
  tenantMiddleware,
    whatsappWebhookHandler,
)

export default router;