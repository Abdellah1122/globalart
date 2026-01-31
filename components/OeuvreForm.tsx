'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { addOeuvre, updateOeuvre } from '@/app/actions/oeuvres';

interface Props {
    oeuvre?: any;
    onSuccess?: () => void;
}

export default function OeuvreForm({ oeuvre, onSuccess }: Props) {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setLoading(true);
        setMessage('');

        const formData = new FormData(event.currentTarget);

        // Sanity check for images (only for new uploads)
        const images = formData.getAll('images');
        if (images.length > 3) {
            setMessage('Max 3 images allowed per upload');
            setLoading(false);
            return;
        }

        let result;
        if (oeuvre) {
            // If updating, we map 'images' field to 'new_images' expected by server action? 
            // OR just fix server action.
            // My server action `updateOeuvre` expects `new_images`.
            // So we reconstruct formData or just append?
            // Converting 'images' to 'new_images'
            formData.delete('images');
            for (const file of images) {
                formData.append('new_images', file);
            }

            result = await updateOeuvre(oeuvre._id, null, formData);
        } else {
            result = await addOeuvre(null, formData);
        }

        if (result.success) {
            setMessage(oeuvre ? 'Success! Updated.' : 'Success! Oeuvre added.');
            if (!oeuvre) {
                (event.target as HTMLFormElement).reset();
            }
            if (onSuccess) {
                setTimeout(() => onSuccess(), 1000); // Close after 1s
            }
        } else {
            setMessage(result.message || 'Error occurred.');
        }
        setLoading(false);
    };

    return (
        <Card className="w-full max-w-2xl mx-auto border-0 shadow-none">
            {!oeuvre && (
                <CardHeader className="px-0">
                    <CardTitle>Add New Oeuvre</CardTitle>
                </CardHeader>
            )}
            <CardContent className="px-0">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Name of Oeuvre</Label>
                        <Input id="name" name="name" required defaultValue={oeuvre?.name} />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="artist">Artist Name</Label>
                        <Input id="artist" name="artist" required defaultValue={oeuvre?.artist} />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea id="description" name="description" required defaultValue={oeuvre?.description} className="min-h-[100px]" />
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="price_mad">Price (MAD)</Label>
                            <Input id="price_mad" name="price_mad" type="number" required defaultValue={oeuvre?.price?.mad} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="price_eur">Price (EUR)</Label>
                            <Input id="price_eur" name="price_eur" type="number" step="0.01" required defaultValue={oeuvre?.price?.eur} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="price_usd">Price (USD)</Label>
                            <Input id="price_usd" name="price_usd" type="number" step="0.01" required defaultValue={oeuvre?.price?.usd} />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="images">{oeuvre ? 'Add Images (Optional)' : 'Images (Max 3)'}</Label>
                        <Input
                            id="images"
                            name="images"
                            type="file"
                            accept="image/*"
                            multiple
                            required={!oeuvre}
                        />
                        <p className="text-xs text-muted-foreground">
                            {oeuvre ? 'New images will be added to the gallery.' : 'Hold Cmd/Ctrl to select multiple files.'}
                        </p>
                    </div>

                    {message && (
                        <p className={`text-sm ${message.includes('Success') ? 'text-green-600' : 'text-red-500'}`}>
                            {message}
                        </p>
                    )}

                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? (oeuvre ? 'Updating...' : 'Adding...') : (oeuvre ? 'Update Oeuvre' : 'Add Oeuvre')}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
