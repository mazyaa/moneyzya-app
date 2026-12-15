'use server';

import { ENVIRONMENT } from '@/config/environment';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({
  apiKey:ENVIRONMENT.googleGenAiApiKey
});

export async function handleChat() {
    const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: 'kasih gua code typescript untuk membuat fungsi untuk menghitung luas lingkaran dengan jari-jari 7 cm',
        config: {},
    });

    return response.text;
};