'use server';
/**
 * @fileOverview An AI tutor agent that answers student questions about course material.
 *
 * - askStudentQuestion - A function that handles student questions and provides explanations.
 * - StudentQuestionInput - The input type for the askStudentQuestion function.
 * - StudentQuestionOutput - The return type for the askStudentQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StudentQuestionInputSchema = z.object({
  question: z.string().describe('The student\'s question about course material.'),
  context: z
    .string()
    .optional()
    .describe('Optional context or course material related to the question.'),
});
export type StudentQuestionInput = z.infer<typeof StudentQuestionInputSchema>;

const StudentQuestionOutputSchema = z.object({
  explanation: z
    .string()
    .describe('A clear and concise explanation provided by the AI tutor.'),
});
export type StudentQuestionOutput = z.infer<typeof StudentQuestionOutputSchema>;

export async function askStudentQuestion(
  input: StudentQuestionInput
): Promise<StudentQuestionOutput> {
  return studentQuestionAnsweringFlow(input);
}

const prompt = ai.definePrompt({
  name: 'studentQuestionAnsweringPrompt',
  input: {schema: StudentQuestionInputSchema},
  output: {schema: StudentQuestionOutputSchema},
  prompt: `You are an AI tutor designed to help students understand difficult concepts and solve problems related to their course material.
Provide a clear, concise, and easy-to-understand explanation for the student's question.

Here is the student's question:
{{{question}}}

{{#if context}}
Here is some relevant course material or context:
{{{context}}}
{{/if}}

Please provide your explanation, focusing on clarity and conciseness.`,
});

const studentQuestionAnsweringFlow = ai.defineFlow(
  {
    name: 'studentQuestionAnsweringFlow',
    inputSchema: StudentQuestionInputSchema,
    outputSchema: StudentQuestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
