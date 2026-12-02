const base = document.body.dataset.section ? "../" : "./";
document.getElementById("siteHeader").innerHTML = `<header class="topbar">
    <div class="container topbar__inner">
      <div class="brand">
        <img class="brand-badge" src="${base}teacher-tools/assets/images/inky-paws-logo.png" width="48" height="48" alt="Inky Paws">
        <!-- CHANGE SHOP NAME HERE -->
        <span>My Resource Shop</span>
      </div>

      <div class="top-actions">
        <!-- YOU CAN CHANGE THESE BUTTON LABELS OR REMOVE THEM -->
        <div class="icon-pill">💖 Favorites</div>
        <div class="icon-pill">✨ New</div>
        <div class="icon-pill">🧺 Basket</div>
        <a class="icon-pill" href="${base}games/index.html">🎮 Games</a>
        <a class="icon-pill" href="${base}teacher-tools/">🍎 Teacher Tools</a>
      </div>
    </div>
  </header>`;
document.getElementById("siteChat").innerHTML = `<aside class="assistant-widget" aria-label="Inky Paws Assistant">
    <button id="assistantLauncher" class="assistant-launcher" type="button" aria-controls="assistantPanel" aria-expanded="false">
      <span aria-hidden="true">💬</span>
      <span>Ask Inky Paws</span>
    </button>

    <section id="assistantPanel" class="assistant-panel" aria-labelledby="assistantTitle" hidden>
      <header class="assistant-header">
        <h2 id="assistantTitle">Inky Paws Assistant</h2>
        <div class="assistant-header-actions">
          <button id="assistantNewChat" class="assistant-new-chat" type="button">New chat</button>
          <button id="assistantClose" class="assistant-close" type="button" aria-label="Close chat">✕</button>
        </div>
      </header>
      <div id="assistantMessages" class="assistant-messages" aria-live="polite"></div>
      <form id="assistantForm" class="assistant-form">
        <label class="visually-hidden" for="assistantInput">Your message</label>
        <input id="assistantInput" class="assistant-input" type="text" placeholder="Type a message…" autocomplete="off" required />
        <button id="assistantSend" class="assistant-send" type="submit">Send</button>
      </form>
    </section>
  </aside>`;
document.getElementById("siteFooter").innerHTML = `<div class="container"><a href="${base}index.html#catalog">Inky Paws · Catalogue</a></div>`;
    const assistantUrl = 'https://inky-paws-bot.letsgovamosandiamo.workers.dev/';
    const assistantStorageKey = 'inkyPawsAssistantHistory';
    const assistantWelcomeMessage = 'Hello! How can I help you today?';
    const assistantLauncher = document.getElementById('assistantLauncher');
    const assistantPanel = document.getElementById('assistantPanel');
    const assistantClose = document.getElementById('assistantClose');
    const assistantNewChat = document.getElementById('assistantNewChat');
    const assistantMessages = document.getElementById('assistantMessages');
    const assistantForm = document.getElementById('assistantForm');
    const assistantInput = document.getElementById('assistantInput');
    const assistantSend = document.getElementById('assistantSend');
    let assistantHistory = [];

    function appendAssistantInlineMarkdown(container, text) {
      const pattern = /(\*\*[^*\n]+\*\*|\*[^*\n]+\*)/g;
      let lastIndex = 0;

      text.replace(pattern, (match, _group, offset) => {
        container.appendChild(document.createTextNode(text.slice(lastIndex, offset)));
        const element = document.createElement(match.startsWith('**') ? 'strong' : 'em');
        element.textContent = match.startsWith('**') ? match.slice(2, -2) : match.slice(1, -1);
        container.appendChild(element);
        lastIndex = offset + match.length;
        return match;
      });

      container.appendChild(document.createTextNode(text.slice(lastIndex)));
    }

    function renderAssistantMarkdown(container, text) {
      const lines = text.split(/\r?\n/);
      let list = null;

      lines.forEach((line, index) => {
        const bullet = line.match(/^\s*[-*]\s+(.+)$/);
        if (bullet) {
          if (!list) {
            list = document.createElement('ul');
            container.appendChild(list);
          }
          const item = document.createElement('li');
          appendAssistantInlineMarkdown(item, bullet[1]);
          list.appendChild(item);
          return;
        }

        list = null;
        if (index > 0) container.appendChild(document.createElement('br'));
        appendAssistantInlineMarkdown(container, line);
      });
    }

    function saveAssistantHistory() {
      try {
        localStorage.setItem(assistantStorageKey, JSON.stringify(assistantHistory));
      } catch (error) {
        console.warn('Could not save chat history:', error);
      }
    }

    function loadAssistantHistory() {
      try {
        const saved = JSON.parse(localStorage.getItem(assistantStorageKey));
        assistantHistory = Array.isArray(saved)
          ? saved.filter(item => item && typeof item.text === 'string' && (item.type === 'user' || item.type === 'bot'))
          : [];
      } catch (_error) {
        assistantHistory = [];
      }
    }

    function addAssistantMessage(text, type, options = {}) {
      const message = document.createElement('div');
      message.className = `assistant-message assistant-message-${type}${options.loading ? ' assistant-message-loading' : ''}`;
      if (type === 'bot' && !options.loading) renderAssistantMarkdown(message, text);
      else message.textContent = text;
      assistantMessages.appendChild(message);
      assistantMessages.scrollTop = assistantMessages.scrollHeight;

      if (options.save !== false) {
        assistantHistory.push({ text, type });
        saveAssistantHistory();
      }
      return message;
    }

    function restoreAssistantHistory() {
      assistantMessages.innerHTML = '';
      loadAssistantHistory();
      if (assistantHistory.length === 0) {
        addAssistantMessage(assistantWelcomeMessage, 'bot', { save: false });
        return;
      }
      assistantHistory.forEach(message => addAssistantMessage(message.text, message.type, { save: false }));
    }

    function setAssistantLoading(isLoading) {
      assistantInput.disabled = isLoading;
      assistantSend.disabled = isLoading;
      assistantSend.textContent = isLoading ? 'Sending…' : 'Send';
    }

    function openAssistant() {
      assistantPanel.hidden = false;
      assistantLauncher.hidden = true;
      assistantLauncher.setAttribute('aria-expanded', 'true');
      assistantInput.focus();
    }

    function closeAssistant() {
      assistantPanel.hidden = true;
      assistantLauncher.hidden = false;
      assistantLauncher.setAttribute('aria-expanded', 'false');
      assistantLauncher.focus();
    }

    function startNewAssistantChat() {
      if (assistantHistory.length > 0 && !window.confirm('Clear this conversation and start a new chat?')) return;
      assistantHistory = [];
      try {
        localStorage.removeItem(assistantStorageKey);
      } catch (error) {
        console.warn('Could not clear saved chat history:', error);
      }
      assistantMessages.innerHTML = '';
      addAssistantMessage(assistantWelcomeMessage, 'bot', { save: false });
      assistantInput.focus();
    }

    async function sendAssistantMessage(event) {
      event.preventDefault();
      const userText = assistantInput.value.trim();
      if (!userText) return;

      addAssistantMessage(userText, 'user');
      assistantInput.value = '';
      setAssistantLoading(true);
      const loadingMessage = addAssistantMessage('Thinking…', 'bot', { loading: true, save: false });

      try {
        const response = await fetch(assistantUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: userText })
        });

        if (response.status === 429) {
          loadingMessage.remove();
          addAssistantMessage('Inky is taking a short break. Please try again later.', 'bot');
          return;
        }

        if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
        const data = await response.json();
        if (typeof data.reply !== 'string') throw new Error('The response did not include a reply');

        loadingMessage.remove();
        addAssistantMessage(data.reply, 'bot');
      } catch (error) {
        console.error('Chatbot request failed:', error);
        loadingMessage.remove();
        addAssistantMessage("Sorry, I couldn't get a reply right now. Please try again.", 'bot');
      } finally {
        setAssistantLoading(false);
        assistantInput.focus();
      }
    }

    assistantLauncher.addEventListener('click', openAssistant);
    assistantClose.addEventListener('click', closeAssistant);
    assistantNewChat.addEventListener('click', startNewAssistantChat);
    assistantForm.addEventListener('submit', sendAssistantMessage);
    restoreAssistantHistory();


document.addEventListener("keydown", event => { if(event.key === "Escape" && !assistantPanel.hidden && !document.querySelector("dialog[open]")) closeAssistant(); });
