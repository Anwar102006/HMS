import { Request, Response, NextFunction } from 'express';
import { Patient } from '../models/Patient';
import { ApiResponse } from '@hms/shared';
import { User } from '../models/User';

export const getAllPatients = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const patients = await Patient.find().populate('user', '-password');
        res.json({
            success: true,
            message: 'Patients fetched successfully',
            data: patients,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        next(error);
    }
};

export const createPatient = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const patient = await Patient.create(req.body);
        const populatedPatient = await patient.populate('user', '-password');
        res.status(201).json({
            success: true,
            message: 'Patient created successfully',
            data: populatedPatient,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        next(error);
    }
};
