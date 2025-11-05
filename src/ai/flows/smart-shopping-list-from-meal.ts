'use server';
/**
 * @fileOverview A smart shopping list AI agent.
 *
 * - generateShoppingList - A function that handles the generation of a shopping list from a meal.
 * - SmartShoppingListInput - The input type for the generateShoppingList function.
 * - SmartShoppingListOutput - The return type for the generateShoppingList function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartShoppingListInputSchema = z.string().describe('The meal to generate a shopping list for.');
export type SmartShoppingListInput = z.infer<typeof SmartShoppingListInputSchema>;

const SmartShoppingListOutputSchema = z.object({
  ingredients: z.array(z.string()).describe('The list of ingredients for the meal.'),
});
export type SmartShoppingListOutput = z.infer<typeof SmartShoppingListOutputSchema>;

export async function generateShoppingList(input: SmartShoppingListInput): Promise<SmartShoppingListOutput> {
  return smartShoppingListFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartShoppingListPrompt',
  input: {schema: SmartShoppingListInputSchema},
  output: {schema: SmartShoppingListOutputSchema},
  prompt: `You are a shopping list assistant. Generate a shopping list of ingredients for the following meal: {{{$input}}}. Return the ingredients as a JSON array of strings. Do not include measurements or quantities, only the item names.`,
});

const smartShoppingListFlow = ai.defineFlow(
  {
    name: 'smartShoppingListFlow',
    inputSchema: SmartShoppingListInputSchema,
    outputSchema: SmartShoppingListOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
