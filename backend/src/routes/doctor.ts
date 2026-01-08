import { Router } from 'express';
import {
    getAllDoctors,
    getDoctorById,
    getAvailableDoctors,
    getDoctorsBySpecialization,
    createDoctor,
    updateDoctor,
} from '../controllers/doctor';
import { authenticate, authorize } from '../middleware/auth';
import { Role } from '@hms/shared';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Doctors
 *   description: Doctor management
 */

router.get('/', authenticate, getAllDoctors);
router.get('/available', authenticate, getAvailableDoctors);
router.get(
    '/specialization/:specialization',
    authenticate,
    getDoctorsBySpecialization
);
router.get('/:id', authenticate, getDoctorById);

router.post('/', authenticate, authorize(Role.ADMIN), createDoctor);
router.put(
    '/:id',
    authenticate,
    authorize(Role.ADMIN, Role.DOCTOR),
    updateDoctor
);

export default router;
