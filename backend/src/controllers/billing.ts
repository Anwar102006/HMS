import { Request, Response, NextFunction } from 'express';
import { Invoice } from '../models/Invoice';
import { Payment } from '../models/Payment';

export const getInvoices = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const invoices = await Invoice.find().populate({
            path: 'patient',
            populate: { path: 'user', select: '-password' },
        });
        res.json({
            success: true,
            message: 'Invoices fetched successfully',
            data: invoices,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        next(error);
    }
};

export const createInvoice = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const invoice = await Invoice.create(req.body);
        res.status(201).json({
            success: true,
            message: 'Invoice created successfully',
            data: invoice,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        next(error);
    }
};
