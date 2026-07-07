const form = document.getElementById("feedbackForm");
const statusMessage = document.getElementById("statusMessage");
const feedbackList = document.getElementById("feedbackList");

// Replace this later with your AWS API Gateway URL
const API_URL = "";

let localFeedback = JSON.parse(localStorage.getItem("feedback")) || [];

displayFeedback();

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    showStatus("Please fill in all fields.", "red");
    return;
  }

  const feedback = {
    id: Date.now().toString(),
    name,
    email,
    message,
    createdAt: new Date().toLocaleString()
  };

  if (API_URL) {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(feedback)
      });

      if (!response.ok) {
        throw new Error("Failed to submit feedback");
      }

      showStatus("Feedback submitted to AWS successfully.", "green");
    } catch (error) {
      showStatus("AWS error. Saved locally instead.", "orange");
      saveLocal(feedback);
    }
  } else {
    saveLocal(feedback);
    showStatus("Feedback saved locally. Connect AWS API later.", "green");
  }

  form.reset();
  displayFeedback();
});

function saveLocal(feedback) {
  localFeedback.unshift(feedback);
  localStorage.setItem("feedback", JSON.stringify(localFeedback));
}

function displayFeedback() {
  feedbackList.innerHTML = "";

  if (localFeedback.length === 0) {
    feedbackList.innerHTML = "<p>No feedback submitted yet.</p>";
    return;
  }

  localFeedback.forEach(item => {
    const div = document.createElement("div");
    div.className = "feedback-item";

    div.innerHTML = `
      <h3>${item.name}</h3>
      <small>${item.email} — ${item.createdAt}</small>
      <p>${item.message}</p>
    `;

    feedbackList.appendChild(div);
  });
}

function showStatus(message, color) {
  statusMessage.textContent = message;
  statusMessage.style.color = color;
}