const API_KEY = "";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

const historico = [];

function adicionarMensagem(texto, tipo) {
  const wrapper = document.createElement("div");
  wrapper.classList.add("message-wrapper", tipo);

  const avatar = document.createElement("div");
  avatar.classList.add("avatar", tipo);
  avatar.textContent = tipo === "ai" ? "🤖" : "🧑";

  const mensagem = document.createElement("div");
  mensagem.classList.add("message", tipo);
  mensagem.textContent = texto;

  wrapper.appendChild(avatar);
  wrapper.appendChild(mensagem);
  chatBox.appendChild(wrapper);
  chatBox.scrollTop = chatBox.scrollHeight;
}

async function enviarMensagem() {
  const texto = userInput.value.trim();
  if (!texto) return;

  adicionarMensagem(texto, "user");
  userInput.value = "";
  sendBtn.disabled = true;
  sendBtn.textContent = "Aguarde...";

  historico.push({
    role: "user",
    parts: [{ text: texto }],
  });

  try {
    const resposta = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: historico }),
    });

    const dados = await resposta.json();
    const textoIA = dados.candidates[0].content.parts[0].text;

    historico.push({
      role: "model",
      parts: [{ text: textoIA }],
    });

    adicionarMensagem(textoIA, "ai");
  } catch (erro) {
    adicionarMensagem("Erro ao conectar com a IA. Tente novamente.", "ai");
    console.error(erro);
  }

  sendBtn.disabled = false;
  sendBtn.textContent = "Enviar";
}

sendBtn.addEventListener("click", enviarMensagem);

userInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") enviarMensagem();
});
