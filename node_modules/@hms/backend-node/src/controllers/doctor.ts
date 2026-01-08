import { Request, Response, NextFunction } from 'express';
import { Doctor } from '../models/Doctor';
import { ApiResponse } from '@hms/shared';

export const getAllDoctors = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const doctors = await Doctor.find().populate('user', '-password');
        const response: ApiResponse = {
            success: true,
            message: 'Doctors fetched successfully',
            data: doctors,
            timestamp: new Date().toISOString(),
        };
        res.json(response);
    } catch (error) {
        next(error);
    }
};

export const getDoctorById = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const doctor = await Doctor.findById(req.params.id).populate(
            'user',
            '-password'
        );
        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: 'Doctor not found',
                data: null,
                timestamp: new Date().toISOString(),
            });
        }
        const response: ApiResponse = {
            success: true,
            message: 'Doctor fetched successfully',
            data: doctor,
            timestamp: new Date().toISOString(),
        };
        res.json(response);
    } catch (error) {
        next(error);
    }
};

export const getDoctorsBySpecialization = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const doctors = await Doctor.find({
            specialization: req.params.specialization,
        }).populate('user', '-password');
        const response: ApiResponse = {
            success: true,
            message: 'Doctors fetched successfully',
            data: doctors,
            timestamp: new Date().toISOString(),
        };
        res.json(response);
    } catch (error) {
        next(error);
    }
};

export const getAvailableDoctors = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const doctors = await Doctor.find({ isAvailable: true }).populate(
            'user',
            '-password'
        );
        const response: ApiResponse = {
            success: true,
            message: 'Available doctors fetched successfully',
            data: doctors,
            timestamp: new Date().toISOString(),
        };
        res.json(response);
    } catch (error) {
        next(error);
    }
};

export const createDoctor = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const doctor = await Doctor.create(req.body);
        const populatedDoctor = await doctor.populate('user', '-password');
        const response: ApiResponse = {
            success: true,
            message: 'Doctor created successfully',
            data: populatedDoctor,
            timestamp: new Date().toISOString(),
        };
        res.status(201).json(response);
    } catch (error) {
        next(error);
    }
};

export const updateDoctor = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
        }).populate('user', '-password');
        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: 'Doctor not found',
                data: null,
                timestamp: new Date().toISOString(),
            });
        }
        const response: ApiResponse = {
            success: true,
            message: 'Doctor updated successfully',
            data: doctor,
            timestamp: new Date().toISOString(),
        };
        res.json(response);
    } catch (error) {
        next(error);
    }
};
