'use client';

import { aiProductFinder } from '@/ai/flows/ai-product-finder';
import { products } from '@/lib/data';
import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Bot, Loader, Send, User } from 'lucide-react';
import { ProductCard } from './product-card';

type FormInput = {
  prompt: string;
};

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
  products?: string[];
};

export function AiFinderClient({ productSpecs }: { productSpecs: string }) {
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, reset } = useForm<FormInput>();

  const onSubmit: SubmitHandler<FormInput> = async (data) => {
    if (!data.prompt.trim()) return;

    const userMessage: ChatMessage = { role: 'user', content: data.prompt };
    setChatHistory((prev) => [...prev, userMessage]);
    setIsLoading(true);
    reset();

    try {
      const result = await aiProductFinder({
        userInput: data.prompt,
        chatHistory: chatHistory.map(msg => ({ role: msg.role, content: msg.content })),
        productSpecs,
      });
      
      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: result.refinedPrompt || 'Aquí tienes algunas recomendaciones basadas en tu consulta.',
        products: result.products,
      };
      setChatHistory((prev) => [...prev, assistantMessage]);

    } catch (error) {
      console.error(error);
      const errorMessage: ChatMessage = {
        role: 'assistant',
        content: 'Lo siento, ha ocurrido un error. Por favor, inténtalo de nuevo.',
      };
      setChatHistory((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <p className="text-muted-foreground">
          Ejemplo: "Necesito una luz potente para un almacén de 10 metros de altura" o "Busco bombillas de estilo vintage para un restaurante".
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-4">
          {chatHistory.map((message, index) => (
            <div key={index} className={`flex items-start gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}>
              {message.role === 'assistant' && (
                <div className="bg-primary text-primary-foreground rounded-full p-2">
                  <Bot size={20} />
                </div>
              )}
              <div className={`p-3 rounded-lg max-w-[80%] ${message.role === 'user' ? 'bg-accent text-accent-foreground' : 'bg-muted'}`}>
                <p>{message.content}</p>
                {message.products && message.products.length > 0 && (
                  <div className="mt-4">
                    <h4 className="font-semibold mb-2">Productos Recomendados:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {message.products
                        .map(productName => products.find(p => p.name.toLowerCase() === productName.toLowerCase()))
                        .filter((p): p is NonNullable<typeof p> => p != null)
                        .map(product => (
                          <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                  </div>
                )}
              </div>
               {message.role === 'user' && (
                <div className="bg-accent text-accent-foreground rounded-full p-2">
                  <User size={20} />
                </div>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-3">
              <div className="bg-primary text-primary-foreground rounded-full p-2 animate-pulse">
                <Bot size={20} />
              </div>
              <div className="p-3 rounded-lg bg-muted flex items-center gap-2">
                 <Loader className="animate-spin" size={16} />
                 <span>Pensando...</span>
              </div>
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <form onSubmit={handleSubmit(onSubmit)} className="w-full flex items-center gap-2">
          <Input
            {...register('prompt')}
            placeholder="Escribe tu consulta aquí..."
            disabled={isLoading}
            autoComplete="off"
          />
          <Button type="submit" disabled={isLoading}>
            <Send size={16} />
            <span className="sr-only">Enviar</span>
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
