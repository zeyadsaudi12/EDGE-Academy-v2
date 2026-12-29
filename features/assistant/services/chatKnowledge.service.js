const ChatKnowledge = require('../models/chatKnowledge.model');

const CACHE_TTL_MS = 30 * 1000;
const MAX_ENTRIES = 500;
let cachedEntries = null;
let cacheExpiresAt = 0;

const STOP_WORDS = new Set([
    'من', 'في', 'على', 'عن', 'الى', 'إلى', 'هو', 'هي', 'ده', 'دي', 'دا', 'هذا', 'هذه',
    'ما', 'ماذا', 'ايه', 'إيه', 'ازاي', 'كيف', 'هل', 'لو', 'انا', 'انت', 'احنا', 'عايز',
    'عاوزه', 'ممكن', 'بعد', 'مع', 'او', 'و', 'يا', 'كل', 'اللي', 'الذي', 'التي', 'كان',
    'تكون', 'يكون', 'تبقى', 'يبقى', 'على', 'منصة'
]);

function normalizeArabic(value) {
    return String(value || '')
        .toLowerCase()
        .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ؤ/g, 'و')
        .replace(/ئ/g, 'ي')
        .replace(/ة/g, 'ه')
        .replace(/[^\p{L}\p{N}]+/gu, ' ')
        .trim();
}

function tokenize(value) {
    return [...new Set(normalizeArabic(value).split(/\s+/).map(token => {
        let normalized = token;
        if (normalized.length > 5 && /^(وال|بال|كال|فال|لل)/.test(normalized)) normalized = normalized.slice(2);
        else if (normalized.length > 4 && /^(ال|و|ب|ف|ك|ل)/.test(normalized)) normalized = normalized.replace(/^(ال|و|ب|ف|ك|ل)/, '');
        return normalized;
    }).filter(token => token.length > 1 && !STOP_WORDS.has(token)))];
}

async function loadEntries() {
    if (cachedEntries && cacheExpiresAt > Date.now()) return cachedEntries;
    const entries = await ChatKnowledge.find({ active: true })
        .select('title question keywords answer updatedAt')
        .sort({ updatedAt: -1 })
        .limit(MAX_ENTRIES)
        .lean();
    cachedEntries = entries;
    cacheExpiresAt = Date.now() + CACHE_TTL_MS;
    return entries;
}

function invalidateKnowledgeCache() {
    cachedEntries = null;
    cacheExpiresAt = 0;
}

async function searchKnowledge(message, limit = 4) {
    try {
        const queryTokens = tokenize(message);
        if (!queryTokens.length) return { matches: [], best: null };

        const query = normalizeArabic(message);
        const entries = await loadEntries();
        const matches = entries.map(entry => {
            const searchableText = `${entry.title} ${entry.question} ${entry.keywords}`;
            const entryTokens = tokenize(searchableText);
            const entryTokenSet = new Set(entryTokens);
            const overlap = queryTokens.filter(token => entryTokenSet.has(token)).length;
            const coverage = overlap / queryTokens.length;
            const titleAndQuestion = normalizeArabic(`${entry.title} ${entry.question}`);
            const exactPhrase = query.length >= 5 && (
                normalizeArabic(entry.question) === query
                || normalizeArabic(entry.title) === query
                || titleAndQuestion.includes(query)
            );
            const score = Math.min(1, coverage + (exactPhrase ? 0.35 : 0));
            return { entry, score, exactPhrase };
        })
            .filter(item => item.score >= 0.24)
            .sort((a, b) => b.score - a.score || new Date(b.entry.updatedAt) - new Date(a.entry.updatedAt))
            .slice(0, Math.max(1, Math.min(Number(limit) || 4, 6)));

        return { matches, best: matches[0] || null };
    } catch (error) {
        console.warn('[Chat knowledge] تعذر تحميل المعلومات اليدوية:', error.name);
        return { matches: [], best: null };
    }
}

function formatKnowledgeContext(matches = []) {
    return matches.map(({ entry }, index) =>
        `[معلومة ${index + 1} أضافها مسؤول المنصة]\nالعنوان: ${entry.title}\nالسؤال: ${entry.question || 'غير محدد'}\nكلمات مفتاحية: ${entry.keywords || 'غير محددة'}\nالإجابة: ${entry.answer}`
    ).join('\n\n');
}

module.exports = { searchKnowledge, formatKnowledgeContext, invalidateKnowledgeCache };
