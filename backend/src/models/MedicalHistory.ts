import mongoose, { Schema } from 'mongoose';

const medicalHistorySchema = new Schema(
    {
        patient: {
            type: Schema.Types.ObjectId,
            ref: 'Patient',
            required: true,
        },
        conditionName: {
            type: String,
            required: true,
        },
        treatment: {
            type: String,
        },
        diagnosisDate: {
            type: Date,
            default: Date.now,
        },
        notes: {
            type: String,
        },
        prescribedMedications: {
            type: String,
        },
        attendingDoctor: {
            type: String,
        },
        isChronic: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

export const MedicalHistory = mongoose.model(
    'MedicalHistory',
    medicalHistorySchema
);
