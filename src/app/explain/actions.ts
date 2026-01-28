'use server';

import { explainConcept } from '@/ai/flows/explain-concept';
import { z } from 'zod';

const ExplainInputSchema = z.object({
  concept: z.string().min(2),
});

type ExplanationResult =
  | { success: true; explanation: string }
  | { success: false; error: string };

export async function getExplanation(
  input: z.infer<typeof ExplainInputSchema>
): Promise<ExplanationResult> {
  const parsedInput = ExplainInputSchema.safeParse(input);

  if (!parsedInput.success) {
    return {
      success: false,
      error: 'Invalid input. Please provide a valid concept.',
    };
  }

  try {
    const result = await explainConcept(parsedInput.data);
    if (result.explanation) {
      return { success: true, explanation: result.explanation };
    } else {
      return { success: false, error: 'Failed to generate an explanation.' };
    }
  } catch (error) {
    console.error('Error fetching explanation:', error);
    return {
      success: false,
      error:
        'An unexpected error occurred while contacting the AI. Please try again later.',
    };
  }
}
