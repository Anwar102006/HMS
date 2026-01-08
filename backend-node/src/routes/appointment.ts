import { Router } from 'express';
import {
    getAllAppointments,
    createAppointment,
} from '../controllers/appointment';
import { authenticate } from '../middleware/auth';

const router = Router();

router.get('/', authenticate, getAllAppointments);
router.post('/', authenticate, createAppointment);

export default router;
