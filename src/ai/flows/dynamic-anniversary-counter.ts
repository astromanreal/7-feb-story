'use server';
/**
 * @fileOverview A Genkit flow to calculate and display the number of days of love since the couple's first interaction.
 *
 * - `calculateDaysOfLove` - A function that calculates the number of days between two dates.
 * - `CalculateDaysOfLoveInput` - The input type for the `calculateDaysOfLove` function.
 * - `CalculateDaysOfLoveOutput` - The return type for the `calculateDaysOfLove` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CalculateDaysOfLoveInputSchema = z.object({
  startDate: z
    .string()
    .describe('The start date in ISO 8601 format (YYYY-MM-DD).'),
});

export type CalculateDaysOfLoveInput = z.infer<
  typeof CalculateDaysOfLoveInputSchema
>;

const CalculateDaysOfLoveOutputSchema = z.object({
  daysOfLove: z
    .number()
    .describe('The number of days between the start date and today.'),
});

export type CalculateDaysOfLoveOutput = z.infer<
  typeof CalculateDaysOfLoveOutputSchema
>;

export async function calculateDaysOfLove(
  input: CalculateDaysOfLoveInput
): Promise<CalculateDaysOfLoveOutput> {
  return calculateDaysOfLoveFlow(input);
}

const calculateDaysOfLoveFlow = ai.defineFlow(
  {
    name: 'calculateDaysOfLoveFlow',
    inputSchema: CalculateDaysOfLoveInputSchema,
    outputSchema: CalculateDaysOfLoveOutputSchema,
  },
  async input => {
    const startDate = new Date(input.startDate);
    const today = new Date();

    // Calculate the difference in milliseconds
    const diffInMs = today.getTime() - startDate.getTime();

    // Convert milliseconds to days
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    return {daysOfLove: diffInDays};
  }
);
