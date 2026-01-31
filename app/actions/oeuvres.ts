'use server';

import { revalidatePath } from 'next/cache';
import dbConnect from '@/lib/mongodb';
import Oeuvre from '@/models/Oeuvre';
import cloudinary from '@/lib/cloudinary';

export async function addOeuvre(prevState: any, formData: FormData) {
    try {
        await dbConnect();

        const name = formData.get('name') as string;
        const artist = formData.get('artist') as string;
        const description = formData.get('description') as string;
        const priceMad = formData.get('price_mad') as string;
        const priceEur = formData.get('price_eur') as string;
        const priceUsd = formData.get('price_usd') as string;

        const images = formData.getAll('images') as File[];

        if (!name || !artist || !description || !priceMad) {
            return { success: false, message: 'Missing required fields' };
        }

        const uploadedImageUrls: string[] = [];

        for (const image of images) {
            if (image.size > 0 && image.name !== 'undefined') {
                const arrayBuffer = await image.arrayBuffer();
                const buffer = Buffer.from(arrayBuffer);

                const result = await new Promise<any>((resolve, reject) => {
                    cloudinary.uploader.upload_stream(
                        { folder: 'oeuvres' },
                        (error, result) => {
                            if (error) reject(error);
                            else resolve(result);
                        }
                    ).end(buffer);
                });
                uploadedImageUrls.push(result.secure_url);
            }
        }

        await Oeuvre.create({
            name,
            artist,
            description,
            images: uploadedImageUrls,
            price: {
                mad: Number(priceMad),
                eur: Number(priceEur),
                usd: Number(priceUsd),
            },
        });

        revalidatePath('/oeuvres');
        revalidatePath('/admin');

        return { success: true, message: 'Oeuvre added successfully' };
    } catch (error: any) {
        console.error('Error adding oeuvre:', error);
        return { success: false, message: error.message || 'Something went wrong' };
    }
}

// Helper to extract public ID
function getPublicIdFromUrl(url: string) {
    try {
        const regex = /\/upload\/(?:v\d+\/)?(.+)\.[^.]+$/;
        const match = url.match(regex);
        return match ? match[1] : null;
    } catch (e) {
        return null;
    }
}

export async function deleteOeuvre(id: string) {
    try {
        await dbConnect();
        const oeuvre = await Oeuvre.findById(id);
        if (!oeuvre) return { success: false, message: 'Oeuvre not found' };

        // Delete images from Cloudinary
        if (oeuvre.images && oeuvre.images.length > 0) {
            const publicIds = oeuvre.images.map((url: string) => getPublicIdFromUrl(url)).filter((id: any) => id);
            if (publicIds.length > 0) {
                await cloudinary.api.delete_resources(publicIds);
            }
        }

        await Oeuvre.findByIdAndDelete(id);
        revalidatePath('/oeuvres');
        revalidatePath('/admin');
        return { success: true, message: 'Deleted successfully' };
    } catch (error: any) {
        console.error('Delete error:', error);
        return { success: false, message: error.message };
    }
}

export async function updateOeuvre(id: string, prevState: any, formData: FormData) {
    try {
        await dbConnect();

        const name = formData.get('name') as string;
        const artist = formData.get('artist') as string;
        const description = formData.get('description') as string;
        const priceMad = formData.get('price_mad') as string;
        const priceEur = formData.get('price_eur') as string;
        const priceUsd = formData.get('price_usd') as string;

        const newImages = formData.getAll('new_images') as File[];

        if (!name || !artist || !description) {
            return { success: false, message: 'Missing required fields' };
        }

        // Handle new image uploads
        const newImageUrls: string[] = [];
        for (const image of newImages) {
            if (image.size > 0 && image.name !== 'undefined') {
                const arrayBuffer = await image.arrayBuffer();
                const buffer = Buffer.from(arrayBuffer);
                const result = await new Promise<any>((resolve, reject) => {
                    cloudinary.uploader.upload_stream({ folder: 'oeuvres' }, (error, result) => {
                        if (error) reject(error); else resolve(result);
                    }).end(buffer);
                });
                newImageUrls.push(result.secure_url);
            }
        }

        const oeuvre = await Oeuvre.findById(id);
        if (!oeuvre) return { success: false, message: 'Not found' };

        oeuvre.name = name;
        oeuvre.artist = artist;
        oeuvre.description = description;
        oeuvre.price = {
            mad: Number(priceMad),
            eur: Number(priceEur),
            usd: Number(priceUsd),
        };

        if (newImageUrls.length > 0) {
            oeuvre.images = [...oeuvre.images, ...newImageUrls];
        }

        await oeuvre.save();

        revalidatePath('/oeuvres');
        revalidatePath('/admin');
        revalidatePath(`/oeuvres/${id}`);

        return { success: true, message: 'Updated successfully' };
    } catch (error: any) {
        return { success: false, message: error.message };
    }
}

export async function getOeuvres() {
    await dbConnect();
    const oeuvres = await Oeuvre.find({}).sort({ createdAt: -1 }).lean();
    // Serialize MongoDB objects to simple JSON objects
    return oeuvres.map((oeuvre: any) => ({
        _id: oeuvre._id.toString(),
        name: oeuvre.name,
        artist: oeuvre.artist,
        description: oeuvre.description,
        images: oeuvre.images,
        price: oeuvre.price,
        createdAt: oeuvre.createdAt?.toISOString() || new Date().toISOString(),
    }));
}

export async function getOeuvre(id: string) {
    await dbConnect();
    try {
        const oeuvre = await Oeuvre.findById(id).lean();
        if (!oeuvre) return null;
        return {
            _id: (oeuvre as any)._id.toString(),
            name: (oeuvre as any).name,
            artist: (oeuvre as any).artist,
            description: (oeuvre as any).description,
            images: (oeuvre as any).images,
            price: (oeuvre as any).price,
            createdAt: (oeuvre as any).createdAt?.toISOString() || new Date().toISOString(),
        };
    } catch (error) {
        console.error("Error fetching oeuvre:", error);
        return null;
    }
}
