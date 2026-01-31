import mongoose from 'mongoose';

export interface Oeuvre extends mongoose.Document {
    name: string;
    artist: string;
    description: string;
    images: string[];
    price: {
        mad: number;
        eur: number;
        usd: number;
    };
    createdAt: Date;
    updatedAt: Date;
}

const OeuvreSchema = new mongoose.Schema<Oeuvre>(
    {
        name: {
            type: String,
            required: [true, 'Please provide a name for this oeuvre.'],
            maxlength: [100, 'Name cannot be more than 100 characters'],
        },
        artist: {
            type: String,
            required: [true, 'Please provide the artist name'],
            maxlength: [60, 'Artist name cannot be more than 60 characters'],
        },
        description: {
            type: String,
            required: [true, 'Please provide a description'],
        },
        images: {
            type: [String],
            validate: {
                validator: function (v: string[]) {
                    return v.length <= 3;
                },
                message: 'You can upload a maximum of 3 images.',
            },
        },
        price: {
            mad: { type: Number, required: true },
            eur: { type: Number, required: true },
            usd: { type: Number, required: true },
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.models.Oeuvre || mongoose.model<Oeuvre>('Oeuvre', OeuvreSchema);
