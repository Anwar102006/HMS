import jwt from 'jsonwebtoken';

export const generateTokens = (user: any) => {
    const accessToken = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET || 'your_secret',
        { expiresIn: '1d' }
    );

    const refreshToken = jwt.sign(
        { id: user._id },
        process.env.JWT_REFRESH_SECRET || 'your_refresh_secret',
        { expiresIn: '7d' }
    );

    return { accessToken, refreshToken };
};

export const verifyToken = (token: string, secret: string) => {
    return jwt.verify(token, secret);
};
