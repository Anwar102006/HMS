import mongoose, { Schema } from 'mongoose';

const availabilitySchema = new Schema({
    dayOfWeek: {
        type: String,
        required: true,
        enum: ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'],
    },
    startTime: {
        type: String,
        required: true,
    },
    endTime: {
        type: String,
        required: true,
    },
});

const doctorSchema = new Schema(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            unique: true,
        },
        specialization: {
            type: String,
            required: true,
        },
        licenseNumber: {
            type: String,
            required: true,
            unique: true,
        },
        consultationFee: {
            type: Number,
            required: true,
        },
        qualification: {
            type: String,
        },
        yearsOfExperience: {
            type: Number,
        },
        bio: {
            type: String,
        },
        isAvailable: {
            type: Boolean,
            default: true,
        },
        availabilities: [availabilitySchema],
    },
    {
        timestamps: true,
    }
);

export const Doctor = mongoose.model('Doctor', doctorSchema);
