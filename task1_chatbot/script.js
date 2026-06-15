function sendMessage() {

    let input = document.getElementById("user-input");
    let userText = input.value.toLowerCase().trim();

    let chatBox = document.getElementById("chat-box");

    chatBox.innerHTML += `<p class="user"><b>You:</b> ${input.value}</p>`;

    let botReply = "";

    if (userText.includes("hello") || userText.includes("hi")) {
        botReply = "Hi! How are you?";
    }
    else if (userText.includes("how are you")) {
        botReply = "I am fine. Thank you!";
    }
    else if (
        userText.includes("fine") ||
        userText.includes("good") ||
        userText.includes("great")
    ) {
        botReply = "That's great! How can I help you?";
    }
    else if (userText.includes("your name")) {
        botReply = "My name is CodSoft Chatbot.";
    }
    else if (userText.includes("bye")) {
        botReply = "Goodbye! Have a nice day.";
    }
    else {
        botReply = "Sorry, I don't understand.";
    }

    chatBox.innerHTML += `<p class="bot"><b>Bot:</b> ${botReply}</p>`;

    input.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;
}