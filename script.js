const chat = document.getElementById('chat');
const form = document.getElementById('chatForm');
const promptInput = document.getElementById('prompt');
const sendButton = document.getElementById('sendButton');
const clearButton = document.getElementById('clearButton');
const statusLabel = document.getElementById('status');
const template = document.getElementById('messageTemplate');

const baseSystemMessage = {
  role: 'system',
  content:
    'Você é o Mark-X Web, um assistente útil, direto e amigável. Responda em português do Brasil por padrão.'
};

const history = [baseSystemMessage];

function addMessage(role, text) {
  const node = template.content.firstElementChild.cloneNode(true);
  node.classList.add(role);
  node.querySelector('.role').textContent = role === 'user' ? 'Você' : 'Mark-X';
  node.querySelector('.text').textContent = text;
  chat.appendChild(node);
  chat.scrollTop = chat.scrollHeight;
}

function setLoading(loading) {
  sendButton.disabled = loading;
  promptInput.disabled = loading;
  statusLabel.textContent = loading ? 'Pensando…' : 'Pronto';
}

async function checkHealth() {
  try {
    const response = await fetch('/api/health');
    const data = await response.json();
    if (response.ok) {
      statusLabel.textContent = `Pronto • modelo: ${data.model}`;
    }
  } catch {
    statusLabel.textContent = 'Servidor indisponível';
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const message = promptInput.value.trim();
  if (!message) return;

  addMessage('user', message);
  history.push({ role: 'user', content: message });
  promptInput.value = '';
  setLoading(true);

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Falha na resposta do servidor.');
    }

    addMessage('assistant', data.reply);
    history.push({ role: 'assistant', content: data.reply });
  } catch (error) {
    addMessage('assistant', `Erro: ${error.message}`);
  } finally {
    setLoading(false);
    promptInput.focus();
  }
});

clearButton.addEventListener('click', () => {
  chat.innerHTML = '';
  history.length = 0;
  history.push(baseSystemMessage);
  addMessage('assistant', 'Conversa limpa. Pode mandar sua próxima pergunta.');
});

addMessage(
  'assistant',
  'Olá! Eu sou o Mark-X Web. Configure OPENAI_API_KEY no servidor e envie sua primeira mensagem.'
);
checkHealth();
