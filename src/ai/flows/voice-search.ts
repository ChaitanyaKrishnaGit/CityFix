'use server';
/**
 * @fileOverview An AI-powered voice search flow that transcribes voice input and provides relevant search responses.
 *
 * - voiceSearch - A function that handles the voice search process.
 * - VoiceSearchInput - The input type for the voiceSearch function.
 * - VoiceSearchOutput - The return type for the voiceSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VoiceSearchInputSchema = z.object({
  voiceDataUri: z
    .string()
    .describe(
      'Voice input as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});
export type VoiceSearchInput = z.infer<typeof VoiceSearchInputSchema>;

const VoiceSearchOutputSchema = z.object({
  query: z.string().describe('The transcribed text from the voice input.'),
  response: z.string().describe('The AI-generated response to the transcribed query.'),
});
export type VoiceSearchOutput = z.infer<typeof VoiceSearchOutputSchema>;

export async function voiceSearch(input: VoiceSearchInput): Promise<VoiceSearchOutput> {
  return voiceSearchFlow(input);
}

const voiceSearchPrompt = ai.definePrompt({
  name: 'voiceSearchPrompt',
  input: {schema: VoiceSearchInputSchema},
  output: {schema: VoiceSearchOutputSchema},
  prompt: `You are an AI assistant that provides helpful responses to user queries.

  The user has provided a voice recording that has been transcribed into the following text:
  {{query}}

  Provide a relevant and informative response to the user's query. Use your knowledge base to provide as much information as possible.
  If you don't have answer please respond by \"Sorry I don't have the answer to your question\".`,
});

const voiceSearchFlow = ai.defineFlow(
  {
    name: 'voiceSearchFlow',
    inputSchema: VoiceSearchInputSchema,
    outputSchema: VoiceSearchOutputSchema,
  },
  async input => {
    // Transcribe the voice data using Google Cloud Speech-to-Text (simulated here)
    const transcribedText = await transcribeVoice(input.voiceDataUri);

    const {output} = await voiceSearchPrompt({query: transcribedText});
    return output!;
  }
);

/**
 * Simulates transcribing voice data to text using Google Cloud Speech-to-Text.
 * @param voiceDataUri The voice data URI.
 * @returns The transcribed text.
 */
async function transcribeVoice(voiceDataUri: string): Promise<string> {
  // In a real application, this would use the Google Cloud Speech-to-Text API
  // to transcribe the voice data.
  // This is a placeholder implementation that simply returns a default text.
  //console.log(`Transcribing voice data: ${voiceDataUri}`);
  return "I need help with a leaky faucet";
}
