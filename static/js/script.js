// DOM Elements
const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const newChatBtn = document.getElementById('new-chat-btn');
const historyList = document.getElementById('history-list');
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebar-toggle');

// State Management
let currentChatId = null;
let chats = loadChats();
let messages = [];

// Initialize
init();

function init() {
    // Load or create first chat
    if (chats.length === 0) {
        createNewChat();
    } else {
        loadChat(chats[0].id);
    }
    
    renderHistory();
    setupEventListeners();
}

function setupEventListeners() {
    // Send message
    sendBtn.onclick = sendMessage;
    userInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Auto-resize textarea
    userInput.addEventListener('input', () => {
        userInput.style.height = 'auto';
        userInput.style.height = Math.min(userInput.scrollHeight, 200) + 'px';
        sendBtn.disabled = userInput.value.trim() === '';
    });

    // New chat button
    newChatBtn.onclick = createNewChat;

    // Sidebar toggle (mobile)
    if (sidebarToggle) {
        sidebarToggle.onclick = () => {
            sidebar.classList.toggle('open');
        };
    }

    // Close sidebar when clicking outside (mobile)
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768 && 
            sidebar.classList.contains('open') && 
            !sidebar.contains(e.target) && 
            !sidebarToggle.contains(e.target)) {
            sidebar.classList.remove('open');
        }
    });
}

// Chat Management
function createNewChat() {
    const chatId = Date.now().toString();
    currentChatId = chatId;
    
    messages = [
        {
            role: "system",
            content: `You are CardioBot, a friendly and highly accurate AI assistant specialized only in heart diseases and cardiovascular health.
Explain everything clearly and simply. Never diagnose or prescribe.
Every reply must end with:
"Warning: I am an AI, not a real doctor. This is general information only. Please consult a qualified healthcare professional."`
        }
    ];

    const newChat = {
        id: chatId,
        title: 'New Chat',
        messages: messages,
        timestamp: Date.now()
    };

    chats.unshift(newChat);
    saveChats();
    renderHistory();
    renderChat();
}

function loadChat(chatId) {
    const chat = chats.find(c => c.id === chatId);
    if (!chat) return;

    currentChatId = chatId;
    messages = [...chat.messages];
    renderChat();
    renderHistory();
}

function saveCurrentChat() {
    if (!currentChatId) return;

    const chat = chats.find(c => c.id === currentChatId);
    if (chat) {
        chat.messages = messages;
        chat.timestamp = Date.now();
        
        // Update title from first user message
        const firstUserMessage = messages.find(m => m.role === 'user');
        if (firstUserMessage) {
            chat.title = firstUserMessage.content.substring(0, 50) + (firstUserMessage.content.length > 50 ? '...' : '');
        }
        
        saveChats();
        renderHistory();
    }
}

function deleteChat(chatId, e) {
    e.stopPropagation();
    
    if (confirm('Are you sure you want to delete this chat?')) {
        chats = chats.filter(c => c.id !== chatId);
        saveChats();
        
        if (currentChatId === chatId) {
            if (chats.length > 0) {
                loadChat(chats[0].id);
            } else {
                createNewChat();
            }
        } else {
            renderHistory();
        }
    }
}

// LocalStorage
function saveChats() {
    try {
        localStorage.setItem('cardiobot_chats', JSON.stringify(chats));
    } catch (e) {
        console.error('Error saving chats:', e);
    }
}

function loadChats() {
    try {
        const saved = localStorage.getItem('cardiobot_chats');
        return saved ? JSON.parse(saved) : [];
    } catch (e) {
        console.error('Error loading chats:', e);
        return [];
    }
}

// Rendering
function renderHistory() {
    historyList.innerHTML = '';
    
    if (chats.length === 0) {
        historyList.innerHTML = '<div class="empty-history">No chats yet</div>';
        return;
    }

    chats.forEach(chat => {
        const item = document.createElement('div');
        item.className = `history-item ${chat.id === currentChatId ? 'active' : ''}`;
        item.onclick = () => loadChat(chat.id);
        
        item.innerHTML = `
            <span class="history-item-text">${escapeHtml(chat.title)}</span>
            <span class="history-item-delete" onclick="event.stopPropagation(); deleteChat('${chat.id}', event)">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                </svg>
            </span>
        `;
        
        historyList.appendChild(item);
    });
}

function renderChat() {
    chatBox.innerHTML = '';
    
    // Show welcome message if no user messages
    const hasUserMessages = messages.some(m => m.role === 'user');
    
    if (!hasUserMessages) {
        chatBox.innerHTML = `
            <div class="welcome-message">
                <div class="welcome-icon">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                        <path d="M2 17l10 5 10-5"/>
                        <path d="M2 12l10 5 10-5"/>
                    </svg>
                </div>
                <h2>Welcome to CardioBot</h2>
                <p>I'm your AI assistant specialized in heart diseases and cardiology.</p>
                <p>I can explain symptoms, educate, and answer questions about heart health.</p>
                <div class="warning-box">
                    <strong>Important:</strong> I am NOT a doctor. Always consult a real physician.
                </div>
            </div>
        `;
        return;
    }

    // Render messages (skip system message)
    messages.forEach(msg => {
        if (msg.role === 'user') {
            addMessage(msg.content, 'user', false);
        } else if (msg.role === 'assistant') {
            addMessage(msg.content, 'bot', false);
        }
    });
    
    scrollToBottom();
}

function addMessage(text, sender, animate = true) {
    const div = document.createElement('div');
    div.className = `message ${sender}-message`;
    
    // Convert markdown-like formatting and newlines
    let formattedText = escapeHtml(text);
    formattedText = formattedText.replace(/\n/g, '<br>');
    
    // Simple markdown formatting
    formattedText = formattedText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    formattedText = formattedText.replace(/\*(.*?)\*/g, '<em>$1</em>');
    
    div.innerHTML = formattedText;
    
    if (animate) {
        div.style.animation = 'fadeIn 0.3s ease';
    }
    
    chatBox.appendChild(div);
    scrollToBottom();
}

function showTypingIndicator() {
    const typing = document.createElement('div');
    typing.className = 'message bot-message typing-indicator';
    typing.id = 'typing-indicator';
    typing.innerHTML = `
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
    `;
    chatBox.appendChild(typing);
    scrollToBottom();
}

function removeTypingIndicator() {
    const typing = document.getElementById('typing-indicator');
    if (typing) {
        typing.remove();
    }
}

function scrollToBottom() {
    setTimeout(() => {
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 100);
}

// Message Sending
async function sendMessage() {
    const text = userInput.value.trim();
    if (!text || sendBtn.disabled) return;

    // Add user message
    addMessage(text, 'user');
    messages.push({ role: "user", content: text });
    userInput.value = '';
    userInput.style.height = 'auto';
    sendBtn.disabled = true;
    
    // Save chat
    saveCurrentChat();

    // Show typing indicator
    showTypingIndicator();

    try {
        const res = await fetch('/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ messages })
        });

        const data = await res.json();
        removeTypingIndicator();
        
        if (data.reply) {
            addMessage(data.reply, 'bot');
            messages.push({ role: "assistant", content: data.reply });
            saveCurrentChat();
        } else {
            addMessage('Sorry, I encountered an error. Please try again.', 'bot');
        }
    } catch (err) {
        removeTypingIndicator();
        addMessage('Error connecting to server. Please check your connection and try again.', 'bot');
        console.error('Error:', err);
    }
}

// Utility Functions
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Make deleteChat available globally for onclick handlers
window.deleteChat = deleteChat;

