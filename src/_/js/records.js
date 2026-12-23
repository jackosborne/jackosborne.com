const cards = Array.from(document.querySelectorAll("[data-record-card]"));
const grid = document.querySelector(".records-grid");
const pickButton = document.querySelector("[data-random-record]");
const label = document.querySelector(".records-picker__label");
const selectionStatus = document.querySelector("[data-record-status]");
const clearButton = document.querySelector("[data-clear-record]");

let lastPickedIndex = -1;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function pickRandomRecord(event) {
  if (!cards.length || !pickButton) return;

  cards.forEach(card => card.classList.remove("is-picked"));

  let randomIndex = Math.floor(Math.random() * cards.length);

  if (cards.length > 1) {
    while (randomIndex === lastPickedIndex) {
      randomIndex = Math.floor(Math.random() * cards.length);
    }
  }

  lastPickedIndex = randomIndex;

  const selectedCard = cards[randomIndex];
  selectedCard.classList.add("is-picked");

  const artist = selectedCard.dataset.artist || "";
  const title = selectedCard.dataset.title || "";
  const year = selectedCard.dataset.year || "";

  if (selectionStatus) {
    selectionStatus.textContent = `Selected ${artist} — ${title}${year ? ` (${year})` : ""}.`;
  }

  if (label) {
    label.textContent = "Pick another record";
  }

  if (grid) {
    grid.classList.add("has-picked");
  }

  if (clearButton) {
    clearButton.hidden = false;
  }

  // Keyboard activation (detail 0) and reduced motion jump straight to the record.
  const smooth = !reducedMotion.matches && event?.detail > 0;
  selectedCard.scrollIntoView({
    behavior: smooth ? "smooth" : "auto",
    block: "center",
    inline: "nearest",
  });
}

function clearSelection() {
  cards.forEach(card => card.classList.remove("is-picked"));

  if (grid) {
    grid.classList.remove("has-picked");
  }

  if (selectionStatus) {
    selectionStatus.textContent = "Selection cleared.";
  }

  if (label) {
    label.textContent = "Pick a record";
  }

  if (clearButton) {
    clearButton.hidden = true;
  }

  lastPickedIndex = -1;
  pickButton?.focus({ preventScroll: true });
}

if (pickButton) {
  pickButton.addEventListener("click", pickRandomRecord);
}

if (clearButton) {
  clearButton.addEventListener("click", clearSelection);
}
