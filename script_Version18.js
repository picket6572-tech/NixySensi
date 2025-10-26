document.addEventListener("DOMContentLoaded", function () {
  const chatBody = document.getElementById('chat-body');
  let chatStarted = false;
  let sentMessages = new Set();

  function clearOptions() {
    document.querySelectorAll('.options').forEach(el => el.remove());
  }

  function showTyping() {
    removeTyping();
    const typing = document.createElement('div');
    typing.className = 'typing-indicator';
    typing.id = 'typing-indicator';
    typing.innerHTML = `
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
    `;
    chatBody.appendChild(typing);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function removeTyping() {
    const typing = document.getElementById('typing-indicator');
    if (typing) typing.remove();
  }

  // Mensagem com delay e callback para encadeamento perfeito
  function addMessageWithDelay(text, sender = 'bot', delay = 900, callback = null) {
    if (sender === 'bot' && sentMessages.has(text)) {
      if (callback) callback();
      return;
    }
    if (sender === 'bot') sentMessages.add(text);

    if (sender === 'bot') {
      showTyping();
      setTimeout(() => {
        removeTyping();
        addMessage(text, sender);
        if (callback) callback();
      }, delay);
    } else {
      addMessage(text, sender);
      if (callback) callback();
    }
  }

  function addMessage(text, sender = 'bot') {
    const msg = document.createElement('div');
    msg.className = `message ${sender}`;
    msg.innerText = text;
    chatBody.appendChild(msg);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function showOptions(options) {
    clearOptions();
    if (!options || options.length === 0) return;
    const optionsDiv = document.createElement('div');
    optionsDiv.className = 'options';
    options.forEach(option => {
      let btn;
      if (option.href) {
        btn = document.createElement('a');
        btn.href = option.href;
        btn.target = "_blank";
        btn.className = 'option-btn';
        btn.innerText = option.text;
      } else {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'option-btn';
        btn.innerText = option.text;
        btn.onclick = () => {
          addMessage(option.text, 'user');
          clearOptions();

          if (option.text === "Android" || option.text === "IOS") {
            addMessageWithDelay(
              "Show! Se liga como o Aplicativo da NixySensi funciona no seu celular, e o mais importante: isso NÃO é hack. É um auxiliador de mira 100% seguro e anti-ban. A sua conta fica protegida.",
              "bot",
              1200,
              () => {
                showOptions([
                  { text: "Gostei, como testo ?" }
                ]);
              }
            );
          }

          if (option.text === "Gostei, como testo ?") {
            addMessageWithDelay(
              "Criei uma simulação interativa do nosso painel para você mesmo mexer nas funções e sentir o poder. Clica aí para testar.",
              "bot",
              1200,
              () => {
                showOptions([
                  { text: "Simular gratis", href: "https://painel.nixysensi.com/simulador" }
                ]);
              }
            );
          }
        };
      }
      optionsDiv.appendChild(btn);
    });
    chatBody.appendChild(optionsDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function startChat() {
    if (chatStarted) return;
    chatStarted = true;
    chatBody.innerHTML = "";
    sentMessages.clear();
    removeTyping();

    addMessageWithDelay("Opa! Cansado de pinar tiro e ver os outros dar só capa?", 'bot', 1000, () => {
      addMessageWithDelay("Relaxa, a gente vai resolver isso. Primeiro, me fala aí, você joga em:", 'bot', 1200, () => {
        showOptions([
          { text: "Android" },
          { text: "IOS" }
        ]);
      });
    });
  }

  startChat();
});