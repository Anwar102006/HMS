import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';
import { generateTokens } from '../utils/jwt';
import { ApiResponse } from '@hms/shared';

export const register = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password, firstName, lastName, role, phone } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'User already exists',
                data: null,
                timestamp: new Date().toISOString(),
            });
        }

        const user = await User.create({
            email,
            password,
            firstName,
            lastName,
            role,
            phone,
        });

        const { accessToken, refreshToken } = generateTokens(user);

        const response: ApiResponse = {
            success: true,
            message: 'User registered successfully',
            data: {
                accessToken,
                refreshToken,
                user: {
                    id: user._id,
                    email: user.email,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    role: user.role,
                    phone: user.phone,
                    createdAt: user.createdAt,
                    updatedAt: user.updatedAt,
                },
            },
            timestamp: new Date().toISOString(),
        };

        res.status(201).json(response);
    } catch (error) {
        next(error);
    }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email }).select('+password');
        if (!user || !(await (user as any).comparePassword(password))) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password',
                data: null,
                timestamp: new Date().toISOString(),
            });
        }

        const { accessToken, refreshToken } = generateTokens(user);

        const response: ApiResponse = {
            success: true,
            message: 'Logged in successfully',
            data: {
                accessToken,
                refreshToken,
                user: {
                    id: user._id,
                    email: user.email,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    role: user.role,
                    phone: user.phone,
                    createdAt: user.createdAt,
                    updatedAt: user.updatedAt,
                },
            },
            timestamp: new Date().toISOString(),
        };

        res.status(200).json(response);
    } catch (error) {
        next(error);
    }
};
