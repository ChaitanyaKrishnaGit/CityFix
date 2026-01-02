'use server';

import { provideAISearchResponse, AISearchResponseInput } from '@/ai/flows/ai-search-response';
import { analyzeRepairIssue, AnalyzeRepairIssueInput } from '@/ai/flows/analyze-repair-issue';
import { voiceSearch, VoiceSearchInput } from '@/ai/flows/voice-search';

export async function getAiSearchResponse(input: AISearchResponseInput) {
    try {
        const result = await provideAISearchResponse(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: 'Failed to get AI search response.' };
    }
}

export async function analyzeRepairIssueAction(input: AnalyzeRepairIssueInput) {
    try {
        const result = await analyzeRepairIssue(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: 'Failed to analyze repair issue.' };
    }
}

export async function voiceSearchAction(input: VoiceSearchInput) {
     try {
        const result = await voiceSearch(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: 'Failed to process voice search.' };
    }
}
