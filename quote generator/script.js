const quotes = [
  {
    quote: "The best way to get started is to quit talking and begin doing.",
    author: "Walt Disney"
  },
  {
    quote: "Don’t watch the clock; do what it does. Keep going.",
    author: "Sam Levenson"
  },
  {
    quote: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt"
  },
  {
    quote: "Everything you’ve ever wanted is on the other side of fear.",
    author: "George Addair"
  },
  {
    quote: "The future depends on what you do today.",
    author: "Mahatma Gandhi"
  }
];

function generateQuote() {
  const random = Math.floor(Math.random() * quotes.length);
  const current = quotes[random];

  const quoteEl = document.getElementById("quote");
  const authorEl = document.getElementById("author");

  // Reset animation
  quoteEl.classList.remove("show");
  authorEl.classList.remove("show");

  setTimeout(() => {
    quoteEl.textContent = `"${current.quote}"`;
    authorEl.textContent = `— ${current.author}`;
    quoteEl.classList.add("show");
    authorEl.classList.add("show");
  }, 150);
}
