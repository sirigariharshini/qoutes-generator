// Array of sample quotes (you can add more)
const quotes = [
  "Believe in yourself and all that you are.",
  "Success is not final, failure is not fatal: it is the courage to continue that counts.",
  "Dream big, work hard, stay focused.",
  "Happiness depends upon ourselves.",
  "Do what you can, with what you have, where you are."
];

// Select DOM elements
const quoteEl = document.getElementById("quote");
const statusEl = document.getElementById("status");
const generateBtn = document.getElementById("generate");
const copyBtn = document.getElementById("copy");

// Function to generate a random quote
function generateQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteEl.textContent = quotes[randomIndex];
  statusEl.textContent = ""; // clear status message
}

// Function to copy quote to clipboard
function copyQuote() {
  if (!quoteEl.textContent) return;
  navigator.clipboard.writeText(quoteEl.textContent)
    .then(() => {
      statusEl.textContent = "Copied!";
      setTimeout(() => statusEl.textContent = "", 1500);
    })
    .catch(() => {
      statusEl.textContent = "Failed to copy 😢";
    });
}

// Event listeners
generateBtn.addEventListener("click", generateQuote);
copyBtn.addEventListener("click", copyQuote);
