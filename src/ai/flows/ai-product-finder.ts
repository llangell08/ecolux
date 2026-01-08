// This file is machine-generated - edit at your own risk!

'use server';

/**
 * @fileOverview An AI-powered product finder that suggests relevant products based on user needs.
 *
 * - aiProductFinder - A function that handles the product finding process.
 * - AIProductFinderInput - The input type for the aiProductFinder function.
 * - AIProductFinderOutput - The return type for the aiProductFinder function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIProductFinderInputSchema = z.object({
  userInput: z.string().describe('The user input describing their lighting needs.'),
  chatHistory: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string(),
  })).optional().describe('The chat history between the user and the assistant.'),
  productSpecs: z.string().describe('The product specifications to refine the selection.'),
});

export type AIProductFinderInput = z.infer<typeof AIProductFinderInputSchema>;

const AIProductFinderOutputSchema = z.object({
  products: z.array(z.string()).describe('The list of relevant products.'),
  refinedPrompt: z.string().describe('The refined prompt based on chat history.'),
});

export type AIProductFinderOutput = z.infer<typeof AIProductFinderOutputSchema>;

export async function aiProductFinder(input: AIProductFinderInput): Promise<AIProductFinderOutput> {
  return aiProductFinderFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiProductFinderPrompt',
  input: {schema: AIProductFinderInputSchema},
  output: {schema: AIProductFinderOutputSchema},
  prompt: `You are an AI assistant specializing in suggesting lighting products based on user needs.

  Consider the following product specifications to refine the selection: {{{productSpecs}}}

  Based on the user input and chat history, suggest a list of relevant products.

  User Input: {{{userInput}}}

  Chat History:
  {{#each chatHistory}}
  {{#if (eq this.role \"user\")}}User: {{this.content}}{{/if}}
  {{#if (eq this.role \"assistant\")}}Assistant: {{this.content}}{{/if}}
  {{/each}}

  Refined Prompt: {{refinedPrompt}}

  Products: {{products}}
  `,
});

const aiProductFinderFlow = ai.defineFlow(
  {
    name: 'aiProductFinderFlow',
    inputSchema: AIProductFinderInputSchema,
    outputSchema: AIProductFinderOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
