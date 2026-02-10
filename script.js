const form = document.getElementById("search-form");
const queryInput = document.getElementById("query");

form.addEventListener("submit", (event) => {
  const query = queryInput.value.trim();

  if (!query) {
    event.preventDefault();
    queryInput.focus();
  }
});
