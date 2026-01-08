import mongoose, { Schema } from 'mongoose';

const paymentSchema = new Schema(
    {
        invoice: {
            type: Schema.Types.ObjectId,
            ref: 'Invoice',
            required: true,
        },
        amount: {
            type: Number,
            required: true,
        },
        paymentMethod: {
            type: String,
            required: true,
        },
        transactionId: {
            type: String,
        },
        paymentDate: {
            type: Date,
            default: Date.now,
        },
        notes: {
            type: String,
        },
        receivedBy: {
            type: Schema.Types.ObjectId,
            ref: 'User',
        },
    },
    {
        timestamps: true,
    }
);

export const Payment = mongoose.model('Payment', paymentSchema);
