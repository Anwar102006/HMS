import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';
import { ApiResponse } from '@hms/shared';

export const errorHandler = (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    logger.error(err.stack);

    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';

    const response: ApiResponse = {
        success: false,
        message,
        data: null,
        timestamp: new Date().toISOString(),
        errors: err.errors || undefined,
    };

    res.status(statusCode).json(response);
};
