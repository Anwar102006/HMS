import mongoose, { Schema } from 'mongoose';
import { AppointmentStatus } from '@hms/shared';

const appointmentSchema = new Schema(
    {
        patient: {
            type: Schema.Types.ObjectId,
            ref: 'Patient',
            required: true,
        },
        doctor: {
            type: Schema.Types.ObjectId,
            ref: 'Doctor',
            required: true,
        },
        appointmentTime: {
            type: Date,
            required: true,
        },
        status: {
            type: String,
            enum: Object.values(AppointmentStatus),
            default: AppointmentStatus.PENDING,
        },
        reason: {
            type: String,
        },
        notes: {
            type: String,
        },
        doctorNotes: {
            type: String,
        },
        durationMinutes: {
            type: Number,
            default: 30,
        },
    },
    {
        timestamps: true,
    }
);

export const Appointment = mongoose.model('Appointment', appointmentSchema);
