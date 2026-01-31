'use client';

import { useState } from 'react';
import { deleteOeuvre } from '@/app/actions/oeuvres';
import { Trash2, Edit } from 'lucide-react';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import OeuvreForm from './OeuvreForm';
import { Button } from './ui/button';

export default function AdminOeuvreList({ oeuvres }: { oeuvres: any[] }) {
    const [editingOeuvre, setEditingOeuvre] = useState<any>(null);
    const [openEdit, setOpenEdit] = useState(false);

    const handleDelete = async (id: string) => {
        try {
            await deleteOeuvre(id);
        } catch (error) {
            console.error(error);
            alert('Failed to delete');
        }
    };

    return (
        <div className="grid grid-cols-1 gap-4 md:gap-6">
            {oeuvres.length === 0 ? (
                <p className="text-muted-foreground font-light py-8 text-center bg-secondary/30">No artworks in the collection yet.</p>
            ) : (
                oeuvres.map((item: any) => (
                    <div key={item._id} className="group flex flex-col sm:flex-row gap-4 sm:gap-6 p-4 border border-border bg-card hover:border-accent/50 transition-colors items-start sm:items-center relative">
                        <div className="w-full h-48 sm:w-24 sm:h-24 shrink-0 bg-secondary overflow-hidden relative">
                            {item.images[0] ? (
                                <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">No Img</div>
                            )}
                        </div>
                        <div className="flex-grow min-w-0 w-full mb-12 sm:mb-0">
                            <h3 className="font-serif text-lg truncate group-hover:text-accent transition-colors">{item.name}</h3>
                            <p className="text-sm text-muted-foreground font-light">{item.artist}</p>
                            <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4 sm:mt-2 text-xs font-medium text-foreground/80">
                                <span>{item.price.mad} MAD</span>
                                <span className="text-muted-foreground/60 hidden sm:inline">|</span>
                                <span>{item.price.eur} EUR</span>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2 sm:ml-auto absolute sm:relative bottom-4 sm:bottom-auto right-4 sm:right-auto">
                            {/* Edit Button */}
                            <Dialog open={openEdit && editingOeuvre?._id === item._id} onOpenChange={(open) => {
                                if (!open) setEditingOeuvre(null);
                                setOpenEdit(open);
                            }}>
                                <DialogTrigger asChild>
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        onClick={() => {
                                            setEditingOeuvre(item);
                                            setOpenEdit(true);
                                        }}
                                        className="h-8 w-8"
                                    >
                                        <Edit size={14} />
                                    </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                                    <DialogHeader>
                                        <DialogTitle>Edit Oeuvre</DialogTitle>
                                        <DialogDescription>Make changes to the artwork details.</DialogDescription>
                                    </DialogHeader>
                                    {editingOeuvre && (
                                        <OeuvreForm
                                            oeuvre={editingOeuvre}
                                            onSuccess={() => setOpenEdit(false)}
                                        />
                                    )}
                                </DialogContent>
                            </Dialog>

                            {/* Delete Button */}
                            <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button variant="destructive" size="icon" className="h-8 w-8 hover:bg-red-600">
                                        <Trash2 size={14} />
                                    </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            This action cannot be undone. This will permanently delete the artwork
                                            "{item.name}" and remove its images from the server.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={() => handleDelete(item._id)} className="bg-red-600 hover:bg-red-700">Delete</AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
}
