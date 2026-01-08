import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';
import { setupSwagger } from './config/swagger';
import { connectDB } from './config/database';
import { errorHandler } from './middleware/error';
import authRoutes from './routes/auth';
import doctorRoutes from './routes/doctor';
import patientRoutes from './routes/patient';
import appointmentRoutes from './routes/appointment';
import billingRoutes from './routes/billing';
import { logger } from './utils/logger';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Database connection
connectDB();

// Swagger Documentation
const swaggerSpec = setupSwagger();
app.use('/swagger-ui.html', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get('/v3/api-docs', (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerSpec);
});

// Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/doctors', doctorRoutes);
app.use('/api/v1/patients', patientRoutes);
app.use('/api/v1/appointments', appointmentRoutes);
app.use('/api/v1/billing', billingRoutes);

// Error Handling
app.use(errorHandler);

app.listen(PORT, () => {
    logger.info(`Server is running on port ${PORT}`);
});
