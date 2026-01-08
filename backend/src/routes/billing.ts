import { Router } from 'express';
import { getInvoices, createInvoice } from '../controllers/billing';
import { authenticate, authorize } from '../middleware/auth';
import { Role } from '@hms/shared';

const router = Router();

router.get(
    '/invoices',
    authenticate,
    authorize(Role.ADMIN, Role.RECEPTIONIST),
    getInvoices
);
router.post(
    '/invoices',
    authenticate,
    authorize(Role.ADMIN, Role.RECEPTIONIST),
    createInvoice
);

export default router;
