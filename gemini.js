/**
 * Gemini AI Integration for KDP Book Generator
 */

class GeminiAI {
    constructor() {
        this.apiKey = localStorage.getItem('gemini_api_key') || '';
        this.baseUrl = 'https://generativelanguage.googleapis.com/v1beta/models';
        this.model = 'gemini-2.0-flash';
    }

    setApiKey(key) {
        this.apiKey = key;
        localStorage.setItem('gemini_api_key', key);
    }

    hasApiKey() {
        return this.apiKey && this.apiKey.length > 0;
    }

    async generateContent(prompt, useGrounding = false) {
        if (!this.hasApiKey()) throw new Error('API key not set');

        const url = `${this.baseUrl}/${this.model}:generateContent?key=${this.apiKey}`;
        const requestBody = {
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.8, maxOutputTokens: 2048 }
        };

        if (useGrounding) requestBody.tools = [{ googleSearch: {} }];

        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || 'API request failed');
        }

        const data = await response.json();
        return data.candidates[0]?.content?.parts[0]?.text || '';
    }

    parseJSON(response) {
        try {
            const match = response.match(/\[[\s\S]*\]/);
            return match ? JSON.parse(match[0]) : [];
        } catch { return []; }
    }

    async generateTitles(topic, audience, bookType, tone) {
        const prompt = `Generate 5 viral Amazon KDP book titles for:
Topic: ${topic}, Audience: ${audience}, Type: ${bookType}, Tone: ${tone}
Return ONLY JSON array: ["Title 1", "Title 2", ...]`;
        return this.parseJSON(await this.generateContent(prompt));
    }

    async generateDescription(topic, audience, bookType, tone, title = '') {
        const prompt = `Write Amazon book description for: ${title || topic}
Audience: ${audience}, Type: ${bookType}, Tone: ${tone}
Include hook, benefits with ✓, and call-to-action. Under 2000 chars.`;
        return await this.generateContent(prompt);
    }

    async generateOutline(topic, audience, bookType, tone) {
        const prompt = `Create 8-12 chapter outline for ${bookType} about ${topic} for ${audience}.
Tone: ${tone}. Return JSON: [{"chapter": "Title", "description": "..."}]`;
        return this.parseJSON(await this.generateContent(prompt));
    }

    async generateKeywords(topic, audience, bookType) {
        const prompt = `Generate 10 Amazon search keywords for ${bookType} about ${topic} for ${audience}.
Return JSON array: ["keyword 1", "keyword 2", ...]`;
        return this.parseJSON(await this.generateContent(prompt));
    }

    async fetchLiveTrends() {
        const prompt = `Find 6 trending Amazon KDP book niches/topics right now.
Return JSON: [{"topic": "...", "reason": "...", "bookTypes": ["guide"]}]`;
        return this.parseJSON(await this.generateContent(prompt, true));
    }

    async generateFullBook(topic, audience, bookType, tone) {
        const [titles, description, outline, keywords] = await Promise.all([
            this.generateTitles(topic, audience, bookType, tone),
            this.generateDescription(topic, audience, bookType, tone),
            this.generateOutline(topic, audience, bookType, tone),
            this.generateKeywords(topic, audience, bookType)
        ]);
        return { titles, description, outline, keywords };
    }
}

const geminiAI = new GeminiAI();
