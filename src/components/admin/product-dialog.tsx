'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import type { Product } from '@/lib/data';
import { useEffect } from 'react';
import { categories } from '@/lib/data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

const formSchema = z.object({
  name: z.string().min(2, { message: 'El nombre es obligatorio.' }),
  model: z.string().min(1, { message: 'El modelo es obligatorio.' }),
  category: z.string().min(1, { message: 'La categoría es obligatoria.' }),
  description: z.string().min(10, { message: 'La descripción es obligatoria.' }),
  // Basic spec validation, can be improved
  specs: z.string().min(1, { message: 'Las especificaciones son obligatorias.' }),
});

type ProductFormValues = z.infer<typeof formSchema>;

interface ProductDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (product: Product) => void;
  product: Product | null;
}

export function ProductDialog({ isOpen, onOpenChange, onSave, product }: ProductDialogProps) {
  const form = useForm<ProductFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      model: '',
      category: '',
      description: '',
      specs: '',
    },
  });

  useEffect(() => {
    if (product) {
      form.reset({
        name: product.name,
        model: product.model,
        category: product.category,
        description: product.description,
        specs: JSON.stringify(product.specs, null, 2),
      });
    } else {
      form.reset({
        name: '',
        model: '',
        category: '',
        description: '',
        specs: '{\n  "Potencia": "",\n  "Voltaje": ""\n}',
      });
    }
  }, [product, form]);

  const handleSubmit = (values: ProductFormValues) => {
    try {
      const specs = JSON.parse(values.specs);
      const finalProduct: Product = {
        ...(product || {
          id: '',
          slug: '',
          image: { id: 'placeholder', description: '', imageUrl: 'https://picsum.photos/seed/placeholder/600/600', imageHint: 'placeholder' },
        }),
        ...values,
        slug: values.name.toLowerCase().replace(/\s+/g, '-'),
        specs,
      };
      onSave(finalProduct);
      onOpenChange(false);
    } catch (e) {
      form.setError('specs', { message: 'Formato JSON inválido para las especificaciones.' });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{product ? 'Editar Producto' : 'Añadir Producto'}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre del Producto</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="model"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Modelo</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Categoría</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona una categoría" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {categories.map(cat => (
                         <SelectItem key={cat.name} value={new URLSearchParams(cat.href.split('?')[1]).get('category') || ''}>
                           {cat.name}
                         </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descripción</FormLabel>
                  <FormControl>
                    <Textarea {...field} rows={4} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="specs"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ficha Técnica (JSON)</FormLabel>
                  <FormControl>
                    <Textarea {...field} rows={8} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <DialogFooter className="pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancelar
              </Button>
              <Button type="submit">Guardar</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
