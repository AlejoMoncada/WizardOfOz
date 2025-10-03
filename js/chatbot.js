// Sistema de simulación de chatbot IA

const Chatbot = {
  // Respuestas predefinidas a diferentes tipos de solicitudes del usuario
  responses: {
    'mas corta': (respuestaOriginal) => {
      return respuestaOriginal
        .split('\n\n')
        .filter(p => p.trim().length > 0)
        .slice(0, 3)
        .join('\n\n');
    },

    'mas formal': (respuestaOriginal) => {
      return respuestaOriginal
        .replace(/Hola/g, 'Estimado/a')
        .replace(/Gracias/g, 'Le agradecemos')
        .replace(/tu /g, 'su ')
        .replace(/te /g, 'le ')
        .replace(/tus /g, 'sus ');
    },

    'menos formal': (respuestaOriginal) => {
      return respuestaOriginal
        .replace(/Estimado\/a/g, 'Hola')
        .replace(/Estimada/g, 'Hola')
        .replace(/Estimado/g, 'Hola')
        .replace(/Le agradecemos/g, 'Gracias')
        .replace(/su /g, 'tu ')
        .replace(/le /g, 'te ')
        .replace(/sus /g, 'tus ');
    },

    'agregar disculpa': (respuestaOriginal) => {
      const lines = respuestaOriginal.split('\n\n');
      lines.splice(1, 0, 'Lamentamos profundamente los inconvenientes que esta situación te ha causado. Valoramos tu tiempo y queremos asegurarnos de resolver esto de la mejor manera posible.');
      return lines.join('\n\n');
    },

    'mas empatica': (respuestaOriginal) => {
      const empathy = 'Entendemos perfectamente tu frustración y queremos que sepas que tu satisfacción es nuestra prioridad. ';
      const lines = respuestaOriginal.split('\n\n');
      if (lines.length > 1) {
        lines[1] = empathy + lines[1];
      }
      return lines.join('\n\n');
    }
  },

  // Detectar intención del usuario
  detectIntent(message) {
    const msg = message.toLowerCase().trim();

    if (msg.includes('corta') || msg.includes('breve') || msg.includes('resumi')) {
      return 'mas corta';
    }
    if (msg.includes('formal')) {
      return 'mas formal';
    }
    if (msg.includes('informal') || msg.includes('casual') || msg.includes('amigable')) {
      return 'menos formal';
    }
    if (msg.includes('disculpa') || msg.includes('perdón') || msg.includes('lamento')) {
      return 'agregar disculpa';
    }
    if (msg.includes('empatía') || msg.includes('empatica') || msg.includes('comprensión')) {
      return 'mas empatica';
    }

    return 'generic';
  },

  // Generar respuesta del bot basada en la intención
  generateResponse(userMessage, currentResponse) {
    const intent = this.detectIntent(userMessage);

    if (intent in this.responses) {
      const newResponse = this.responses[intent](currentResponse);
      return {
        success: true,
        message: 'He ajustado la respuesta según tu solicitud. ¿Qué te parece ahora?',
        newResponse
      };
    }

    // Respuestas genéricas para otras consultas
    const genericResponses = [
      '¿Podrías darme más detalles sobre qué te gustaría cambiar?',
      'Entiendo. ¿Hay algo específico que quieras que ajuste en la respuesta?',
      'Claro, puedo ayudarte con eso. ¿Qué aspecto de la respuesta te gustaría modificar?',
      'Por supuesto. Para ayudarte mejor, ¿podrías especificar qué cambio necesitas?'
    ];

    return {
      success: false,
      message: genericResponses[Math.floor(Math.random() * genericResponses.length)],
      newResponse: null
    };
  },

  // Simular delay de escritura (typing indicator)
  async simulateTyping(duration = 1500) {
    return new Promise(resolve => setTimeout(resolve, duration));
  },

  // Mensaje inicial del bot al entrar al chat
  getInitialMessage(caso) {
    return `He analizado el caso ${caso.ticket} de ${caso.cliente.nombre}.

📋 **Puntos clave identificados:**
${Object.entries(caso.analisis_ia).map(([key, value]) => {
  const label = key.charAt(0).toUpperCase() + key.slice(1).replace('_', ' ');
  if (Array.isArray(value)) {
    return `• **${label}:**\n${value.map(v => `  - ${v}`).join('\n')}`;
  }
  return `• **${label}:** ${value}`;
}).join('\n')}

Basándome en este análisis, he preparado una respuesta sugerida para el cliente.`;
  },

  // Mensaje cuando el usuario rechaza la respuesta
  getRejectionMessage() {
    return 'Entiendo que la respuesta no es adecuada. ¿Podrías indicarme qué aspectos te gustaría que mejore? Por ejemplo: "hazla más breve", "agrega una disculpa", "hazla más formal", etc.';
  },

  // Mensaje de confirmación cuando aprueban
  getApprovalMessage() {
    return '¡Perfecto! He guardado la respuesta aprobada. Puedes proceder a la confirmación final antes de enviarla al cliente.';
  }
};

// Función para renderizar mensajes de chat
function renderChatMessage(message, isUser = false, isSpecial = false) {
  const chatContainer = document.getElementById('chat-container');
  if (!chatContainer) return;

  const messageDiv = document.createElement('div');
  messageDiv.className = `flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`;

  // Avatar
  const avatar = document.createElement('img');
  if (isUser) {
    avatar.src = 'https://ui-avatars.com/api/?name=Usuario&background=f39c12&color=fff';
  } else {
    avatar.src = 'https://ui-avatars.com/api/?name=AI&background=13a4ec&color=fff';
  }
  avatar.className = 'w-8 h-8 rounded-full';
  avatar.alt = isUser ? 'Usuario' : 'AegIs IA';

  // Message content
  const contentDiv = document.createElement('div');
  contentDiv.className = `flex flex-col items-start max-w-[85%]`;

  const label = document.createElement('span');
  label.className = 'text-xs text-gray-500 dark:text-gray-400 mb-1';
  label.textContent = isUser ? 'Tú' : 'AegIs ⚙️';

  const bubble = document.createElement('div');
  bubble.className = `${
    isUser
      ? 'bg-primary text-white'
      : isSpecial
        ? 'bg-primary/10 dark:bg-primary/20 border border-primary/50'
        : 'bg-white dark:bg-gray-800'
  } text-gray-800 dark:text-gray-200 p-3 rounded-lg ${
    isUser ? 'rounded-br-none' : 'rounded-bl-none'
  } shadow-sm`;

  // Procesar el mensaje para convertir ** en bold
  const processedMessage = message.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  bubble.innerHTML = `<p class="text-sm whitespace-pre-line">${processedMessage}</p>`;

  contentDiv.appendChild(label);
  contentDiv.appendChild(bubble);

  messageDiv.appendChild(avatar);
  messageDiv.appendChild(contentDiv);

  chatContainer.appendChild(messageDiv);

  // Scroll to bottom
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Mostrar indicador de "escribiendo..."
function showTypingIndicator() {
  const chatContainer = document.getElementById('chat-container');
  if (!chatContainer) return;

  const typingDiv = document.createElement('div');
  typingDiv.id = 'typing-indicator';
  typingDiv.className = 'flex items-start gap-3';
  typingDiv.innerHTML = `
    <img src="https://ui-avatars.com/api/?name=AI&background=13a4ec&color=fff"
         class="w-8 h-8 rounded-full" alt="AegIs IA">
    <div class="bg-white dark:bg-gray-800 p-3 rounded-lg rounded-bl-none shadow-sm">
      <div class="flex gap-1">
        <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
        <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
        <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.4s"></div>
      </div>
    </div>
  `;

  chatContainer.appendChild(typingDiv);
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

function removeTypingIndicator() {
  const indicator = document.getElementById('typing-indicator');
  if (indicator) indicator.remove();
}
