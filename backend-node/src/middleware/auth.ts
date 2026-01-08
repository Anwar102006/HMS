import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { ApiResponse, Role } from '@hms/shared';
import { User } from '../models/User';

export interface AuthRequest extends Request {
    user?: any;
}

export const authenticate = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'No token provided',
                data: null,
                timestamp: new Date().toISOString(),
            });
        }

        const token = authHeader.split(' ')[1];
        const decoded: any = jwt.verify(
            token,
            process.env.JWT_SECRET || 'your_secret'
        );

        const user = await User.findById(decoded.id);
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'User no longer exists',
                data: null,
                timestamp: new Date().toISOString(),
            });
        }

        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid token',
            data: null,
            timestamp: new Date().toISOString(),
        });
    }
};

export const authorize = (...roles: Role[]) => {
    return (req: AuthRequest, res: Response, next: NextFunction) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to access this route',
                data: null,
                timestamp: new Date().toISOString(),
            });
        }
        next();
    };
};
