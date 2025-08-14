document.addEventListener("DOMContentLoaded", () => {
  const socket = io();
  const form = document.getElementById("form");
  const input = document.getElementById("input");
  const messages = document.getElementById("messages");

  function appendMessage(msg, type = "chat") {
    const item = document.createElement("li");
    item.textContent = msg;
    if (type === "system") {
      item.classList.add("system");
    }
    messages.appendChild(item);
    messages.scrollTop = messages.scrollHeight;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (input.value) {
      socket.emit("chat message", input.value);
      input.value = "";
    }
  });

  socket.on("chat message", (msg) => {
    appendMessage(msg, "chat");
  });
  socket.on("system message", (msg) => {
    appendMessage(msg, "system");
  });
  socket.on("connect", () => {
    appendMessage("You have connected to the chat!", "system");
  });
});
