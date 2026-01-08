import { Request, Response, NextFunction } from 'express';
import { Appointment } from '../models/Appointment';
import { ApiResponse } from '@hms/shared';

export const getAllAppointments = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const appointments = await Appointment.find()
            .populate({
                path: 'patient',
                populate: { path: 'user', select: '-password' },
            })
            .populate({
                path: 'doctor',
                populate: { path: 'user', select: '-password' },
            });
        res.json({
            success: true,
            message: 'Appointments fetched successfully',
            data: appointments,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        next(error);
    }
};

export const createAppointment = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const appointment = await Appointment.create(req.body);
        res.status(201).json({
            success: true,
            message: 'Appointment booked successfully',
            data: appointment,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        next(error);
    }
};
