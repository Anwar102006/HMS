import { Router } from 'express';
import { getAllPatients, createPatient } from '../controllers/patient';
import { authenticate, authorize } from '../middleware/auth';
import { Role } from '@hms/shared';

const router = Router();

router.get(
    '/',
    authenticate,
    authorize(Role.ADMIN, Role.DOCTOR, Role.RECEPTIONIST),
    getAllPatients
);
router.post(
    '/',
    authenticate,
    authorize(Role.ADMIN, Role.RECEPTIONIST),
    createPatient
);

export default router;
