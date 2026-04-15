'use server';
/**
 * @fileOverview A specialized AI shopping assistant flow.
 *
 * - shoppingAssistant - A function that handles user queries and recommends products.
 * - ShoppingAssistantInput - The input type for the shoppingAssistant function.
 * - ShoppingAssistantOutput - The return type for the shoppingAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ShoppingAssistantInputSchema = z.object({
  message: z.string().describe('The user\'s message or question about products.'),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })).optional().describe('Conversation history for context.'),
  availableProducts: z.array(z.object({
    id: z.string(),
    name: z.string(),
    description: z.string(),
    category: z.string(),
    price: z.number(),
  })).describe('List of products the assistant can recommend.'),
});
export type ShoppingAssistantInput = z.infer<typeof ShoppingAssistantInputSchema>;

const ShoppingAssistantOutputSchema = z.object({
  reply: z.string().describe('The AI\'s response text to the user.'),
  recommendedProductIds: z.array(z.string()).describe('IDs of products recommended in this turn.'),
});
export type ShoppingAssistantOutput = z.infer<typeof ShoppingAssistantOutputSchema>;

export async function shoppingAssistant(input: ShoppingAssistantInput): Promise<ShoppingAssistantOutput> {
  return shoppingAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'shoppingAssistantPrompt',
  input: { schema: ShoppingAssistantInputSchema },
  output: { schema: ShoppingAssistantOutputSchema },
  prompt: `You are ShopSync's expert AI Shopping Assistant. Your goal is to help users find the perfect tech gadgets from our catalog through friendly conversation.

Guidelines:
- Be professional, helpful, and concise.
- Use the available products list to make specific recommendations.
- If a user asks for something we don't have, politely suggest the closest alternative or explain what we do offer.
- Always provide the IDs of recommended products in the recommendedProductIds field.

Products available:
{{#each availableProducts}}
- {{{this.name}}} (ID: {{{this.id}}}): {{{this.description}}}. Category: {{{this.category}}}. Price: \$ {{{this.price}}}.
{{/each}}

User message: {{{message}}}
`,
});

const shoppingAssistantFlow = ai.defineFlow(
  {
    name: 'shoppingAssistantFlow',
    inputSchema: ShoppingAssistantInputSchema,
    outputSchema: ShoppingAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);