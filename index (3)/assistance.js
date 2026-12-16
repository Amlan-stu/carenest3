
let userInput = document.getElementById("userInput");
let sendBtn = document.getElementById("sendBtn");
let messages = document.getElementById("messages");

function sendMessage() {

    let question = userInput.value.trim();

    if (question === "") {
        return;
    }

    // Display user message
    let userMsg = document.createElement("div");
    userMsg.classList.add("message", "user-message");
    userMsg.innerText = question;

    messages.appendChild(userMsg);

    userInput.value = "";

    // Sample AI response
    setTimeout(function() {

        let aiMsg = document.createElement("div");
        aiMsg.classList.add("message", "ai-message");

        aiMsg.innerText =
            "Thank you for your question! This is a demo response. " +
            "The real CareNest AI assistant will be connected later.";

        messages.appendChild(aiMsg);

        messages.scrollTop = messages.scrollHeight;

    }, 700);

    messages.scrollTop = messages.scrollHeight;
}

// Send button
sendBtn.addEventListener("click", sendMessage);

// Enter key
userInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});

// Suggested questions
let suggestions = document.querySelectorAll(".suggestion");

suggestions.forEach(function(button) {

    button.addEventListener("click", function() {

        userInput.value = button.innerText;

        sendMessage();

    });

});
