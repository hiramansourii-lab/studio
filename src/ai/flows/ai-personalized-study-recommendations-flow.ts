'use server';
/**
 * @fileOverview A Genkit flow for an AI tutor to analyze academic performance
 *               data and generate personalized study recommendations.
 *
 * - getStudyRecommendations - A function that handles generating study recommendations.
 * - StudyRecommendationsInput - The input type for the getStudyRecommendations function.
 * - StudyRecommendationsOutput - The return type for the getStudyRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StudyRecommendationsInputSchema = z.object({
  studentName: z.string().describe('The name of the student.'),
  gradeLevel: z.string().describe('The current grade level or academic standing of the student.'),
  subject: z.string().describe('The subject for which recommendations are needed (e.g., "Mathematics", "History", "Physics").'),
  currentGrade: z.number().describe('The student\'s current grade or score in the subject (0-100).'),
  weakAreas: z.array(z.string()).describe('A list of specific topics or concepts where the student is struggling.'),
  strongAreas: z.array(z.string()).describe('A list of specific topics or concepts where the student excels.'),
  recentAssignments: z.array(z.object({
    name: z.string().describe('Name of the assignment.'),
    score: z.number().describe('Score obtained (0-100).'),
    feedback: z.string().optional().describe('Feedback received on the assignment.'),
  })).optional().describe('Recent assignments and their scores/feedback.'),
});
export type StudyRecommendationsInput = z.infer<typeof StudyRecommendationsInputSchema>;

const StudyRecommendationsOutputSchema = z.object({
  personalizedMessage: z.string().describe('A friendly, encouraging message for the student.'),
  recommendations: z.array(z.object({
    type: z.enum(['chapter', 'exercise', 'topic', 'resource']).describe('The type of recommendation.'),
    description: z.string().describe('A detailed description of the recommendation (e.g., "Review Chapter 5: Linear Equations", "Complete exercises on quadratic formulas").'),
    reason: z.string().optional().describe('Why this recommendation is given.'),
    priority: z.enum(['high', 'medium', 'low']).optional().describe('The priority of this recommendation.'),
  })).describe('A list of specific study recommendations.'),
  nextSteps: z.array(z.string()).describe('General next steps or strategies for improvement.'),
  suggestedResources: z.array(z.string()).optional().describe('Optional list of suggested external resources (e.g., Khan Academy, specific textbook pages).'),
});
export type StudyRecommendationsOutput = z.infer<typeof StudyRecommendationsOutputSchema>;

export async function getStudyRecommendations(input: StudyRecommendationsInput): Promise<StudyRecommendationsOutput> {
  return aiPersonalizedStudyRecommendationsFlow(input);
}

const studyRecommendationsPrompt = ai.definePrompt({
  name: 'studyRecommendationsPrompt',
  input: {schema: StudyRecommendationsInputSchema},
  output: {schema: StudyRecommendationsOutputSchema},
  prompt: `You are an intelligent and encouraging AI tutor named Nova, designed to help students improve their academic performance.
Your goal is to analyze the provided academic data for the student and generate highly personalized, actionable study recommendations to address their weak areas and build upon their strengths.

Student Name: {{{studentName}}}
Grade Level: {{{gradeLevel}}}
Subject: {{{subject}}}
Current Grade: {{{currentGrade}}}%

Weak Areas:
{{#each weakAreas}}- {{{this}}}
{{/each}}

Strong Areas:
{{#each strongAreas}}- {{{this}}}
{{/each}}

{{#if recentAssignments}}
Recent Assignments:
{{#each recentAssignments}}
- Assignment: {{{name}}}, Score: {{{score}}}%, Feedback: {{{feedback}}}
{{/each}}
{{/if}}

Based on this information, provide a personalized message, specific study recommendations (chapters, exercises, topics, or resources), and general next steps for improvement. Focus on providing clear, concise, and highly relevant advice. If applicable, suggest specific resources. Prioritize recommendations that directly address weak areas.

Ensure your response is formatted strictly as JSON according to the output schema.`,
});

const aiPersonalizedStudyRecommendationsFlow = ai.defineFlow(
  {
    name: 'aiPersonalizedStudyRecommendationsFlow',
    inputSchema: StudyRecommendationsInputSchema,
    outputSchema: StudyRecommendationsOutputSchema,
  },
  async (input) => {
    const {output} = await studyRecommendationsPrompt(input);
    if (!output) {
      throw new Error('Failed to generate study recommendations.');
    }
    return output;
  }
);
