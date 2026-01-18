// App State
const state = {
    currentSection: 'dashboard',
    selectedNiche: null,
    generatedBook: null,
    isGenerating: false
};

// DOM Elements
const navBtns = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');
const actionCards = document.querySelectorAll('.action-card');
const filterBtns = document.querySelectorAll('.filter-btn');
const nicheGrid = document.getElementById('niche-grid');
const generateBtn = document.getElementById('generate-btn');
const topicInput = document.getElementById('topic-input');
const audienceInput = document.getElementById('audience-input');
const toneSelect = document.getElementById('tone-select');
const copyBtn = document.getElementById('copy-btn');
const downloadBtn = document.getElementById('download-btn');
const outputTabs = document.querySelectorAll('.output-tab');

// API Modal Elements
const apiModal = document.getElementById('api-modal');
const apiKeyInput = document.getElementById('api-key-input');
const saveApiKeyBtn = document.getElementById('save-api-key');
const skipApiKeyBtn = document.getElementById('skip-api-key');
const settingsBtn = document.getElementById('settings-btn');

// Initialize
function init() {
    checkApiKey();
    setupNavigation();
    setupActionCards();
    setupFilters();
    setupOutputTabs();
    renderNiches('all');
    setupGenerator();
    setupPreview();
    setupApiModal();
    setupQuickGenerate();
    setupRefreshTrends();
    updateAIStatus();
}

// API Key Management
function checkApiKey() {
    if (!geminiAI.hasApiKey()) {
        apiModal.classList.remove('hidden');
    } else {
        apiModal.classList.add('hidden');
    }
}

function setupApiModal() {
    saveApiKeyBtn.addEventListener('click', () => {
        const key = apiKeyInput.value.trim();
        if (key) {
            geminiAI.setApiKey(key);
            apiModal.classList.add('hidden');
            updateAIStatus();
            showToast('API key saved!');
        }
    });

    skipApiKeyBtn.addEventListener('click', () => {
        apiModal.classList.add('hidden');
    });

    settingsBtn.addEventListener('click', () => {
        apiKeyInput.value = geminiAI.apiKey || '';
        apiModal.classList.remove('hidden');
    });
}

function updateAIStatus() {
    const statusEl = document.getElementById('ai-status');
    if (geminiAI.hasApiKey()) {
        statusEl.textContent = 'Ready';
        statusEl.style.color = '#22c55e';
    } else {
        statusEl.textContent = 'No Key';
        statusEl.style.color = '#f59e0b';
    }
}

// Navigation
function setupNavigation() {
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => navigateTo(btn.dataset.section));
    });
}

function navigateTo(sectionId) {
    navBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.section === sectionId));
    sections.forEach(section => section.classList.toggle('active', section.id === sectionId));
    state.currentSection = sectionId;
}

// Dashboard Actions
function setupActionCards() {
    actionCards.forEach(card => {
        card.addEventListener('click', () => {
            const action = card.dataset.action;
            navigateTo(action === 'templates' ? 'generator' : action);
        });
    });
}

// Quick Generate
function setupQuickGenerate() {
    const quickBtn = document.getElementById('quick-generate-btn');
    const quickTopic = document.getElementById('quick-topic');

    quickBtn.addEventListener('click', async () => {
        const topic = quickTopic.value.trim();
        if (!topic) {
            showToast('Please enter a topic');
            return;
        }
        topicInput.value = topic;
        audienceInput.value = 'Beginners';
        navigateTo('generator');
        await generateBook();
    });
}

// Trending Filters
function setupFilters() {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderNiches(btn.dataset.category);
        });
    });
}

function renderNiches(category) {
    const filtered = category === 'all' ? NICHES : NICHES.filter(n => n.category === category);
    nicheGrid.innerHTML = filtered.map(niche => `
        <div class="niche-card">
            <span class="category">${niche.category}</span>
            <h4>${niche.title}</h4>
            <div class="meta">
                <span class="competition-${niche.competition}">● ${capitalize(niche.competition)}</span>
                <span>📈 ${niche.demand}</span>
            </div>
            <div class="keywords">
                ${niche.keywords.slice(0, 3).map(k => `<span class="keyword-tag">${k}</span>`).join('')}
            </div>
            <button class="use-niche-btn" data-niche-id="${niche.id}">Use This Niche →</button>
        </div>
    `).join('');

    document.querySelectorAll('.use-niche-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const niche = NICHES.find(n => n.id === parseInt(btn.dataset.nicheId));
            if (niche) {
                topicInput.value = niche.title;
                navigateTo('generator');
            }
        });
    });
}

// Live Trends
function setupRefreshTrends() {
    const refreshBtn = document.getElementById('refresh-trends');
    refreshBtn.addEventListener('click', fetchLiveTrends);
}

async function fetchLiveTrends() {
    if (!geminiAI.hasApiKey()) {
        showToast('Please add your API key first');
        apiModal.classList.remove('hidden');
        return;
    }

    const refreshBtn = document.getElementById('refresh-trends');
    const refreshIcon = document.getElementById('refresh-icon');
    const container = document.getElementById('live-trends-container');
    const trendsDiv = document.getElementById('live-trends');

    refreshIcon.style.animation = 'spin 1s linear infinite';
    refreshBtn.disabled = true;

    try {
        const trends = await geminiAI.fetchLiveTrends();
        container.classList.remove('hidden');
        trendsDiv.innerHTML = trends.map(t => `
            <div class="live-trend-item">
                <h4>🔥 ${t.topic}</h4>
                <p>${t.reason}</p>
                <div class="keywords" style="margin-top: 0.5rem">
                    ${(t.bookTypes || []).map(bt => `<span class="keyword-tag">${bt}</span>`).join('')}
                </div>
            </div>
        `).join('');
        showToast('Trends updated!');
    } catch (error) {
        showToast('Error: ' + error.message);
    } finally {
        refreshIcon.style.animation = '';
        refreshBtn.disabled = false;
    }
}

// Output Tabs
function setupOutputTabs() {
    outputTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            outputTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            document.querySelectorAll('.output-panel').forEach(p => p.classList.remove('active'));
            document.getElementById(`${tab.dataset.output}-panel`).classList.add('active');
        });
    });
}

// Generator
function setupGenerator() {
    generateBtn.addEventListener('click', generateBook);
}

async function generateBook() {
    if (state.isGenerating) return;

    const bookType = document.querySelector('input[name="bookType"]:checked').value;
    const topic = topicInput.value.trim() || 'Productivity';
    const audience = audienceInput.value.trim() || 'Beginners';
    const tone = toneSelect.value;

    const statusEl = document.getElementById('generation-status');

    if (geminiAI.hasApiKey()) {
        // AI Generation
        state.isGenerating = true;
        statusEl.classList.remove('hidden');
        generateBtn.disabled = true;

        try {
            const book = await geminiAI.generateFullBook(topic, audience, bookType, tone);
            displayGeneratedContent(book, topic);
            state.generatedBook = { ...book, topic, audience, bookType };
            updatePreview();
            showToast('Book generated!');
        } catch (error) {
            showToast('Error: ' + error.message);
        } finally {
            state.isGenerating = false;
            statusEl.classList.add('hidden');
            generateBtn.disabled = false;
        }
    } else {
        // Fallback: Use template-based generation
        const book = generateFallbackContent(topic, audience, bookType);
        displayGeneratedContent(book, topic);
        state.generatedBook = { ...book, topic, audience, bookType };
        updatePreview();
    }
}

function generateFallbackContent(topic, audience, bookType) {
    const titles = TITLE_PATTERNS[bookType].slice(0, 5).map(p =>
        p.replace(/{topic}/g, topic).replace(/{audience}/g, audience)
    );
    const description = DESCRIPTION_TEMPLATES[bookType]
        .replace(/{topic}/g, topic).replace(/{audience}/g, audience);
    const outline = TEMPLATES[bookType].structures.map(s => ({
        chapter: s.title.replace('{topic}', topic),
        description: s.content
    }));
    const keywords = [topic.toLowerCase(), `${topic} guide`, `${topic} for ${audience}`.toLowerCase()];
    return { titles, description, outline, keywords };
}

function displayGeneratedContent(book, topic) {
    // Titles
    document.getElementById('titles-output').innerHTML = `
        <ul class="title-list">
            ${book.titles.map(t => `
                <li class="title-item">
                    <span class="title-text">${t}</span>
                    <button class="copy-btn-small" onclick="copyText('${t.replace(/'/g, "\\'")}')">Copy</button>
                </li>
            `).join('')}
        </ul>
    `;

    // Description
    document.getElementById('description-output').innerHTML = `
        <div class="description-box">${book.description}</div>
        <button class="btn-secondary" style="margin-top: 1rem" onclick="copyText(\`${book.description.replace(/`/g, '\\`')}\`)">📋 Copy Description</button>
    `;

    // Outline
    document.getElementById('outline-output').innerHTML = `
        <ul class="outline-list">
            ${book.outline.map(ch => `
                <li class="outline-item">
                    <div class="outline-chapter">${ch.chapter}</div>
                    <div class="outline-description">${ch.description}</div>
                </li>
            `).join('')}
        </ul>
    `;

    // Keywords
    document.getElementById('keywords-output').innerHTML = `
        <div class="keywords-container">
            ${book.keywords.map(k => `<span class="keyword-item" onclick="copyText('${k}')">${k}</span>`).join('')}
        </div>
        <p style="margin-top: 1rem; font-size: 0.875rem; color: var(--text-muted)">💡 Click keywords to copy. Use up to 7 in KDP.</p>
    `;
}

// Preview
function setupPreview() {
    copyBtn.addEventListener('click', copyToClipboard);
    downloadBtn.addEventListener('click', downloadAsText);
    document.getElementById('regenerate-btn').addEventListener('click', () => {
        navigateTo('generator');
        generateBook();
    });
}

function updatePreview() {
    const preview = document.getElementById('preview-content');
    if (!state.generatedBook) {
        preview.innerHTML = '<div class="placeholder-content"><span class="placeholder-icon">📖</span><p>Generate a book first...</p></div>';
        return;
    }
    const book = state.generatedBook;
    preview.innerHTML = `
        <h2>${book.titles[0] || book.topic}</h2>
        <h4>${book.titles[1] || ''}</h4>
        <h3>Description</h3>
        <p>${book.description.replace(/\n/g, '<br>')}</p>
        <h3>Table of Contents</h3>
        <ol>${book.outline.map(ch => `<li>${ch.chapter}</li>`).join('')}</ol>
        <h3>Keywords</h3>
        <p>${book.keywords.join(', ')}</p>
    `;
}

function copyToClipboard() {
    if (!state.generatedBook) return;
    const book = state.generatedBook;
    const text = `TITLE: ${book.titles[0]}\n\nDESCRIPTION:\n${book.description}\n\nOUTLINE:\n${book.outline.map((ch, i) => `${i + 1}. ${ch.chapter}`).join('\n')}\n\nKEYWORDS: ${book.keywords.join(', ')}`;
    navigator.clipboard.writeText(text).then(() => {
        copyBtn.textContent = '✓ Copied!';
        setTimeout(() => copyBtn.textContent = '📋 Copy All', 2000);
    });
}

function downloadAsText() {
    if (!state.generatedBook) return;
    const book = state.generatedBook;
    const text = `${book.titles[0]}\n${'='.repeat(50)}\n\nDESCRIPTION:\n${book.description}\n\nOUTLINE:\n${book.outline.map((ch, i) => `${i + 1}. ${ch.chapter} - ${ch.description}`).join('\n')}\n\nKEYWORDS: ${book.keywords.join(', ')}`;
    const blob = new Blob([text], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${book.titles[0].replace(/[^a-zA-Z0-9]/g, '_')}.txt`;
    a.click();
}

// Utilities
function capitalize(str) { return str.charAt(0).toUpperCase() + str.slice(1); }

function copyText(text) {
    navigator.clipboard.writeText(text).then(() => showToast('Copied!'));
}

function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = 'position:fixed;bottom:2rem;right:2rem;background:#1a1a24;border:1px solid #6366f1;color:#fff;padding:0.75rem 1.25rem;border-radius:8px;z-index:1000;animation:fadeIn 0.3s';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

document.addEventListener('DOMContentLoaded', init);
