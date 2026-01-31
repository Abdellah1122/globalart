'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { addOeuvre } from '@/app/actions/oeuvres';

export default function OeuvreForm() {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setLoading(true);
        setMessage('');

        const formData = new FormData(event.currentTarget);

        // Sanity check for images
        const images = formData.getAll('images');
        if (images.length > 3) {
            setMessage('Max 3 images allowed');
            setLoading(false);
            return;
        }

        const result = await addOeuvre(null, formData);

        if (result.success) {
            setMessage('Success! Oeuvre added.');
            (event.target as HTMLFormElement).reset();
        } else {
            setMessage(result.message || 'Error occurred.');
        }
        setLoading(false);
    };

    return (
        <Card className="w-full max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle>Add New Oeuvre</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Name of Oeuvre</Label>
                        <Input id="name" name="name" required />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="artist">Artist Name</Label>
                        <Input id="artist" name="artist" required />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea id="description" name="description" required />
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="price_mad">Price (MAD)</Label>
                            <Input id="price_mad" name="price_mad" type="number" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="price_eur">Price (EUR)</Label>
                            <Input id="price_eur" name="price_eur" type="number" step="0.01" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="price_usd">Price (USD)</Label>
                            <Input id="price_usd" name="price_usd" type="number" step="0.01" required />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="images">Images (Max 3)</Label>
                        <Input
                            id="images"
                            name="images"
                            type="file"
                            accept="image/*"
                            multiple
                            required
                        />
                        <p className="text-sm text-gray-500">Hold Cmd/Ctrl to select multiple files.</p>
                    </div>

                    {message && (
                        <p className={`text-sm ${message.includes('Success') ? 'text-green-600' : 'text-red-500'}`}>
                            {message}
                        </p>
                    )}

                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? 'Adding...' : 'Add Oeuvre'}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
