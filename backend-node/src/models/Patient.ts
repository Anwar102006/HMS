import mongoose, { Schema } from 'mongoose';
import { Gender } from '@hms/shared';

const patientSchema = new Schema(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            unique: true,
        },
        dateOfBirth: {
            type: Date,
            required: true,
        },
        gender: {
            type: String,
            enum: Object.values(Gender),
            required: true,
        },
        bloodGroup: {
            type: String,
        },
        address: {
            type: String,
        },
        emergencyContact: {
            type: String,
        },
        emergencyContactName: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

export const Patient = mongoose.model('Patient', patientSchema);
