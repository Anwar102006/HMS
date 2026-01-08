import mongoose, { Schema } from 'mongoose';
import { PaymentStatus } from '@hms/shared';

const invoiceItemSchema = new Schema({
    description: {
        type: String,
        required: true,
    },
    quantity: {
        type: Number,
        required: true,
        default: 1,
    },
    amount: {
        type: Number,
        required: true,
    },
});

const invoiceSchema = new Schema(
    {
        invoiceNumber: {
            type: String,
            required: true,
            unique: true,
        },
        appointment: {
            type: Schema.Types.ObjectId,
            ref: 'Appointment',
        },
        patient: {
            type: Schema.Types.ObjectId,
            ref: 'Patient',
            required: true,
        },
        items: [invoiceItemSchema],
        totalAmount: {
            type: Number,
            required: true,
            default: 0,
        },
        paidAmount: {
            type: Number,
            default: 0,
        },
        status: {
            type: String,
            enum: Object.values(PaymentStatus),
            default: PaymentStatus.PENDING,
        },
        dueDate: {
            type: Date,
        },
        notes: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

invoiceSchema.pre('save', function (next) {
    if (this.isModified('items')) {
        this.totalAmount = this.items.reduce(
            (sum, item) => sum + item.amount * item.quantity,
            0
        );
    }
    next();
});

export const Invoice = mongoose.model('Invoice', invoiceSchema);
