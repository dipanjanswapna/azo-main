'use server';
/**
 * @fileOverview This file implements a Genkit flow for personalized product recommendations.
 *
 * - personalizedProductRecommendations - A function that generates product recommendations based on user data.
 * - PersonalizedProductRecommendationsInput - The input type for the personalizedProductRecommendations function.
 * - PersonalizedProductRecommendationsOutput - The return type for the personalizedProductRecommendations function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema
const PersonalizedProductRecommendationsInputSchema = z.object({
  browsingHistory: z.array(z.string()).describe('List of product names or IDs the user has previously viewed.'),
  cartItems: z.array(
    z.object({
      id: z.string().describe('The unique identifier of the product in the cart.'),
      name: z.string().describe('The name of the product in the cart.'),
      quantity: z.number().describe('The quantity of the product in the cart.'),
    })
  ).describe('List of items currently in the user\'s shopping cart.'),
  availableProducts: z.array(
    z.object({
      id: z.string().describe('The unique identifier of the product.'),
      name: z.string().describe('The name of the product.'),
      description: z.string().describe('A brief description of the product.'),
      category: z.string().describe('The category the product belongs to.'),
      price: z.number().describe('The price of the product.'),
    })
  ).describe('List of all available products with their details.'),
});
export type PersonalizedProductRecommendationsInput = z.infer<typeof PersonalizedProductRecommendationsInputSchema>;

// Output Schema
const PersonalizedProductRecommendationsOutputSchema = z.object({
  recommendations: z.array(z.string()).describe('A list of recommended product names based on browsing history and cart items.'),
});
export type PersonalizedProductRecommendationsOutput = z.infer<typeof PersonalizedProductRecommendationsOutputSchema>;

// Wrapper function to call the Genkit flow
export async function personalizedProductRecommendations(
  input: PersonalizedProductRecommendationsInput
): Promise<PersonalizedProductRecommendationsOutput> {
  return personalizedProductRecommendationsFlow(input);
}

// Define the prompt
const personalizedProductRecommendationsPrompt = ai.definePrompt({
  name: 'personalizedProductRecommendationsPrompt',
  input: { schema: PersonalizedProductRecommendationsInputSchema },
  output: { schema: PersonalizedProductRecommendationsOutputSchema },
  prompt: `You are an expert personalized shopping assistant. Your goal is to provide relevant product recommendations to a user based on their shopping activity.\n\nThe user's recent browsing history includes:\n{{#if browsingHistory}}\n  {{#each browsingHistory}}\n    - {{{this}}}\n  {{/each}}\n{{else}}\n  No browsing history available.\n{{/if}}\n\nThe user's current shopping cart contains:\n{{#if cartItems}}\n  {{#each cartItems}}\n    - Product ID: {{{this.id}}}, Name: {{{this.name}}}, Quantity: {{{this.quantity}}}\n  {{/each}}\n{{else}}\n  No items in the cart.\n{{/if}}\n\nHere is a list of products currently available in the shop:\n{{#each availableProducts}}\n  Product ID: {{{this.id}}}\n  Name: {{{this.name}}}\n  Description: {{{this.description}}}\n  Category: {{{this.category}}}\n  Price: {{{this.price}}}\n---\n{{/each}}\n\nBased on the browsing history and cart items, recommend up to 5 unique product names from the "available products" list that the user would most likely be interested in. Prioritize products that complement items in the cart or align with browsing patterns. If no specific recommendations can be made, return an empty array.\n\nOutput your recommendations as a JSON array of strings, where each string is a product name.\n\nExamples:\nIf the user browsed "Laptop A", "Mouse B", and has "Keyboard C" in cart, and "Laptop D", "Monitor E", "Mouse F", "Webcam G" are available:\n{\n  "recommendations": ["Laptop D", "Monitor E", "Mouse F"]\n}\n\nIf the user browsed "T-shirt S", "Jeans M", and has "Sneakers L" in cart, and "Hat One", "Gloves Two", "Socks Three" are available:\n{\n  "recommendations": ["Hat One", "Socks Three"]\n}\n`,
});

// Define the Genkit flow
const personalizedProductRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedProductRecommendationsFlow',
    inputSchema: PersonalizedProductRecommendationsInputSchema,
    outputSchema: PersonalizedProductRecommendationsOutputSchema,
  },
  async (input) => {
    const { output } = await personalizedProductRecommendationsPrompt(input);
    // The prompt is designed to directly return the output in the desired schema.
    return output!;
  }
);
