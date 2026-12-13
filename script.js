
const chat = document.getElementById("chat");
const messageInput = document.getElementById("message");
const statusText = document.getElementById("status");

function addMessage(sender, text) {
  const p = document.createElement("p");
  p.textContent = sender + ": " + text;
  p.style.marginBottom = "12px";
  chat.appendChild(p);
  chat.scrollTop = chat.scrollHeight;
}


function speak(text) {
  if (!("speechSynthesis" in window)) {
    addMessage("JARVIS", "Voice is not supported in this browser.");
    return;
  }

  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(text);

  speech.lang = "en-US";
  speech.rate = 0.92;
  speech.pitch = 0.85;
  speech.volume = 1;

  const voices = window.speechSynthesis.getVoices();

  const preferredVoice = voices.find(voice =>
    voice.lang === "en-US" &&
    /Google US English|Microsoft David|Alex/i.test(voice.name)
  );

  if (preferredVoice) {
    speech.voice = preferredVoice;
  }

  window.speechSynthesis.speak(speech);
}


function sendMessage() {
  const message = messageInput.value.trim();

  if (!message) return;

  addMessage("YOU", message);
  messageInput.value = "";

  const command = message.toLowerCase();
  let reply = "I'm listening. Tell me what you need.";

  if (command.includes("hello") || command.includes("hi")) {
    reply = "Hello! Good day. JARVIS systems are ready.";
  } 
  else if (command.includes("your name")) {
    reply = "I am JARVIS, your personal AI assistant.";
  } 
  else if (command.includes("time")) {
    reply = "The current time is " +
      new Date().toLocaleTimeString();
  } 
  else if (command.includes("date")) {
    reply = "Today's date is " +
      new Date().toLocaleDateString();
  } 
  else if (command.includes("how are you")) {
    reply = "All systems are functioning normally.";
  } 
  else if (command.includes("help")) {
    reply = "You can ask me for the time, date, or a greeting.";
  }

  setTimeout(() => {
    addMessage("JARVIS", reply);
    speak(reply);
  }, 500);
}

function listen() {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    addMessage("JARVIS", "Voice recognition is not supported in this browser.");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.continuous = false;
  recognition.interimResults = false;

  statusText.textContent = "LISTENING...";

  recognition.onresult = function(event) {
    messageInput.value =
      event.results[0][0].transcript;

    sendMessage();
  };

  recognition.onerror = function() {
    statusText.textContent = "SYSTEM ONLINE";
    addMessage("JARVIS", "I could not hear you clearly. Please try again.");
  };

  recognition.onend = function() {
    statusText.textContent = "SYSTEM ONLINE";
  };

  recognition.start();
}
