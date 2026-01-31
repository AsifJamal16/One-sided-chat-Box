let chatBox = document.getElementById("chatBox");
let messageInput = document.getElementById("messageInput");
let sendBtn = document.getElementById("sendBtn");

function sendMessage() {
    let message = messageInput.value.trim();

    if (message === "") return;

    let msgDiv = document.createElement("div");
    msgDiv.className = "message";
    msgDiv.innerText = message;

    chatBox.appendChild(msgDiv);
    messageInput.value = "";

    chatBox.scrollTop = chatBox.scrollHeight;
}

sendBtn.addEventListener("click", sendMessage);

messageInput.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        sendMessage();
    }
});