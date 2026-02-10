const form = document.getElementById("search-form");
const queryInput = document.getElementById("query");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const query = queryInput.value.trim();
  if (!query) {
    queryInput.focus();
    return;
  }

  const target = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
  window.open(target, "_blank", "noopener,noreferrer");
});
