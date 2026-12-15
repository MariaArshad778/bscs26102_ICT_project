// ============================================================================
// 1. Grab References to DOM Elements
// ============================================================================
const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const chatContainer = document.getElementById("chat-container");
const welcomeScreen = document.getElementById("welcome-screen");
const statusBadge = document.getElementById("status-badge");
const statusText = document.getElementById("status-text");
const newChatBtn = document.getElementById("new-chat-btn");
const promptChips = document.querySelectorAll(".prompt-chip");

// Each page load (or New Chat click) uses a unique session_id so the backend
// keeps separate conversation history per session.
let sessionId = crypto.randomUUID();
let isSending = false;

// ============================================================================
// 2. UI Helper Functions
// ============================================================================

/**
 * Updates the header badge and disables/enables input controls while waiting.
 */
function setLoadingState(loading) {
  isSending = loading;
  sendBtn.disabled = loading;
  userInput.disabled = loading;

  if (loading) {
    statusBadge.classList.add("is-thinking");
    statusText.textContent = "Thinking...";
  } else {
    statusBadge.classList.remove("is-thinking");
    statusText.textContent = "Ready";
  }
}

/**
 * Smoothly adjusts textarea height to fit multi-line user input.
 */
function autoResizeInput() {
  userInput.style.height = "auto";
  userInput.style.height = userInput.scrollHeight + "px";
}

/**
 * Keeps the newest message visible at the bottom of the chat container.
 */
function scrollToBottom() {
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

/**
 * Returns a short formatted time string (e.g., "4:15 PM") for each message.
 */
function getCurrentTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

/**
 * Creates and appends a chat message bubble to the conversation area.
 * Uses textContent so user/bot text is safely rendered without HTML injection.
 */
function addMessage(text, sender, isError = false) {
  // Hide the welcome card once the first message appears
  if (welcomeScreen) {
    welcomeScreen.hidden = true;
  }

  // Outer row
  const row = document.createElement("div");
  row.className = `message-row ${sender}`;

  // Avatar badge ("You" or "AI")
  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = sender === "user" ? "You" : "AI";

  // Bubble + metadata wrapper
  const content = document.createElement("div");
  content.className = "message-content";

  const bubble = document.createElement("div");
  bubble.className = isError ? "message-bubble error" : "message-bubble";
  bubble.textContent = text;

  const meta = document.createElement("div");
  meta.className = "message-meta";

  const timeSpan = document.createElement("span");
  timeSpan.textContent = getCurrentTime();
  meta.appendChild(timeSpan);

  // Add a convenient Copy button on normal assistant replies
  if (sender === "bot" && !isError) {
    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "copy-btn";
    copyBtn.textContent = "Copy";
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = "Copied!";
        setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 1500);
      } catch {
        copyBtn.textContent = "Failed";
      }
    });
    meta.appendChild(copyBtn);
  }

  content.appendChild(bubble);
  content.appendChild(meta);
  row.appendChild(avatar);
  row.appendChild(content);

  chatContainer.appendChild(row);
  scrollToBottom();
  return row;
}

/**
 * Displays an animated three-dot typing bubble while the backend processes.
 */
function showTypingIndicator() {
  const row = document.createElement("div");
  row.className = "message-row bot";
  row.id = "typing-indicator";

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = "AI";

  const content = document.createElement("div");
  content.className = "message-content";

  const bubble = document.createElement("div");
  bubble.className = "message-bubble";
  bubble.setAttribute("aria-label", "Assistant is thinking");

  const dots = document.createElement("div");
  dots.className = "typing-dots";
  dots.innerHTML = "<span></span><span></span><span></span>";

  bubble.appendChild(dots);
  content.appendChild(bubble);
  row.appendChild(avatar);
  row.appendChild(content);

  chatContainer.appendChild(row);
  scrollToBottom();
}

/**
 * Removes the animated typing indicator once a reply or error arrives.
 */
function removeTypingIndicator() {
  const indicator = document.getElementById("typing-indicator");
  if (indicator) {
    indicator.remove();
  }
}

// ============================================================================
// 3. Backend Communication (Preserves existing POST /chat API)
// ============================================================================

async function sendMessage(messageText) {
  const trimmed = messageText.trim();
  if (!trimmed || isSending) return;

  // 1. Show user's message and reset the input box
  addMessage(trimmed, "user");
  userInput.value = "";
  autoResizeInput();

  // 2. Lock UI and show typing dots
  setLoadingState(true);
  showTypingIndicator();

  try {
    // 3. Send question + session_id to the existing FastAPI /chat endpoint
    const response = await fetch("/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: trimmed,
        session_id: sessionId,
      }),
    });

    if (!response.ok) {
      throw new Error(`Server error (${response.status})`);
    }

    const data = await response.json();
    removeTypingIndicator();

    // 4. Display the assistant's answer
    const answer = data && data.answer ? data.answer : "No response received.";
    addMessage(answer, "bot");
  } catch (error) {
    removeTypingIndicator();
    addMessage("Error: " + error.message, "bot", true);
  } finally {
    // 5. Unlock UI and return focus to the input box
    setLoadingState(false);
    userInput.focus();
  }
}

// ============================================================================
// 4. Event Listeners
// ============================================================================

// Handle Send button / form submission
chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  sendMessage(userInput.value);
});

// Send on Enter; allow Shift + Enter for a new line
userInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendMessage(userInput.value);
  }
});

// Grow textarea height as the user types
userInput.addEventListener("input", autoResizeInput);

// Start a fresh conversation with a brand-new session_id
newChatBtn.addEventListener("click", () => {
  if (isSending) return;

  // Remove all rendered message rows while preserving the welcome screen
  const messages = chatContainer.querySelectorAll(".message-row");
  messages.forEach((msg) => msg.remove());

  if (welcomeScreen) {
    welcomeScreen.hidden = false;
  }

  sessionId = crypto.randomUUID();
  userInput.value = "";
  autoResizeInput();
  userInput.focus();
});

// Allow clicking any starter prompt chip to ask that question immediately
promptChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    sendMessage(chip.textContent);
  });
});
