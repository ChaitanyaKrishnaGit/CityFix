'use server';

/**
 * @fileOverview An AI agent for analyzing household repair issues using the Gemini API.
 *
 * - analyzeRepairIssue - A function that handles the analysis of repair issues based on user input (photo or voice description).
 * - AnalyzeRepairIssueInput - The input type for the analyzeRepairIssue function.
 * - AnalyzeRepairIssueOutput - The return type for the analyzeRepairIssue function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeRepairIssueInputSchema = z.object({
  photoDataUri: z
    .string()
    .optional()
    .describe(
      "A photo of the household repair issue, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  voiceDescription: z.string().optional().describe('A voice description of the household repair issue.'),
});

export type AnalyzeRepairIssueInput = z.infer<typeof AnalyzeRepairIssueInputSchema>;

const AnalyzeRepairIssueOutputSchema = z.object({
  costEstimate: z.string().describe('An estimated cost for the repair.'),
  spareParts: z.array(z.string()).describe('A list of required spare parts for the repair.'),
});

export type AnalyzeRepairIssueOutput = z.infer<typeof AnalyzeRepairIssueOutputSchema>;

export async function analyzeRepairIssue(input: AnalyzeRepairIssueInput): Promise<AnalyzeRepairIssueOutput> {
  return analyzeRepairIssueFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeRepairIssuePrompt',
  input: {schema: AnalyzeRepairIssueInputSchema},
  output: {schema: AnalyzeRepairIssueOutputSchema},
  prompt: `You are an AI assistant specialized in analyzing household repair issues.

  Based on the provided information (either a photo or a voice description), provide an estimated cost for the repair and a list of required spare parts.
  
  {% if photoDataUri %}
  Analyze the following photo of the issue: {{media url=photoDataUri}}
  {% endif %}

  {% if voiceDescription %}
  Consider the following voice description: {{{voiceDescription}}}
  {% endif %}

  Provide the output in JSON format.
`,
});

const analyzeRepairIssueFlow = ai.defineFlow(
  {
    name: 'analyzeRepairIssueFlow',
    inputSchema: AnalyzeRepairIssueInputSchema,
    outputSchema: AnalyzeRepairIssueOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
