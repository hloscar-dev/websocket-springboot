let ws, currentUser;

function connect() {
  ws = new WebSocket("ws://localhost:8080/hello");

  ws.onmessage = function (e) {
    printMessage(e.data);
  };

  document.getElementById("connectButton").disabled = true;
  document.getElementById("connectButton").value = "Connected";
  document.getElementById("name").disabled = true;

  currentUser = document.getElementById("name").value;
}

function printMessage(data) {
  const messages = document.getElementById("messages");
  const messageData = JSON.parse(data);

  const newMessage = document.createElement("div");
  newMessage.className = "incoming-message";
  newMessage.innerHTML = messageData.name + " : " + messageData.message;

  messages.appendChild(newMessage);
}

function sendToGroupChat() {
  if (!ws) return;

  const messages = document.getElementById("messages");
  const messageText = document.getElementById("message").value;

  document.getElementById("message").value = "";

  const name = document.getElementById("name").value;

  const messageObject = { name, message: messageText };

  const newMessage = document.createElement("div");
  newMessage.innerHTML = messageText + " : " + currentUser;
  newMessage.className = "outgoing-message";
  messages.appendChild(newMessage);

  ws.send(JSON.stringify(messageObject));
}