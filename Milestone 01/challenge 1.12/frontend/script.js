const messages = [];
const chatDisplay = document.getElementById('chatDisplay');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const BACKEND_URL = window.CHATBOT_BACKEND_URL || 'http://localhost:3000';

function renderMessage(role, content) {
  const messageDiv = document.createElement('div');
  messageDiv.classList.add('message', role);
  messageDiv.textContent = content;
  chatDisplay.appendChild(messageDiv);
  chatDisplay.scrollTop = chatDisplay.scrollHeight;
  return messageDiv;
}

function setLoading(isLoading) {
  sendBtn.disabled = isLoading;
  messageInput.disabled = isLoading;
  sendBtn.textContent = isLoading ? 'Thinking…' : 'Send';
}

async function sendMessage() {
  const text = messageInput.value.trim();
  if (!text || sendBtn.disabled) return;

  messages.push({ role: 'user', content: text });
  renderMessage('user', text);
  messageInput.value = '';
  setLoading(true);
  const loadingMessage = renderMessage('assistant', 'Thinking…');

  try {
    const response = await fetch(`${BACKEND_URL}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages }),
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'The chatbot could not process your request.');
    }

    loadingMessage.remove();
    messages.push({ role: 'assistant', content: data.reply });
    renderMessage('assistant', data.reply);
  } catch (error) {
    loadingMessage.textContent = `Error: ${error.message}`;
    loadingMessage.classList.add('error');
    messages.pop();
  } finally {
    setLoading(false);
    messageInput.focus();
  }
}

sendBtn.addEventListener('click', sendMessage);
messageInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') sendMessage();
});
