(function () {
  "use strict";
  const form = document.getElementById("claim-form");
  const claim = document.getElementById("claim");
  const source = document.getElementById("source");
  const assessment = document.getElementById("assessment");
  const status = document.getElementById("review-status");
  const cards = ["support", "challenge", "source"];
  const placeholders = [
    "The strongest fair reading of the claim.",
    "The missing context or common misread.",
    "What would it take to back this up?"
  ];
  let timers = [];

  ClaimCourt.samples.forEach((sample, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "sample-chip";
    const label = "Sample claim: " + ["Password strength", "Private browsing", "More features"][index];
    button.textContent = label + " ↗";
    button.setAttribute("aria-label", label + ". " + sample.claim);
    button.addEventListener("click", () => {
      claim.value = sample.claim;
      claim.setCustomValidity("");
      updateCount();
      claim.focus();
    });
    document.getElementById("samples").appendChild(button);
  });

  function updateCount() {
    document.getElementById("char-count").textContent = claim.value.length + " / 280";
  }
  claim.addEventListener("input", updateCount);

  function resetReview() {
    timers.forEach(clearTimeout);
    timers = [];
    cards.forEach((name, index) => {
      const card = document.getElementById(name + "-card");
      card.classList.add("pending");
      card.querySelector("p").textContent = placeholders[index];
    });
    document.getElementById("verdict").hidden = true;
    document.getElementById("receipt").hidden = true;
    document.getElementById("waiting").hidden = true;
  }

  function addReceiptRow(list, label, value) {
    const row = document.createElement("div");
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = label;
    description.textContent = value;
    row.append(term, description);
    list.appendChild(row);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!claim.value.trim()) {
      claim.setCustomValidity("Please enter a claim to review.");
      claim.reportValidity();
      return;
    }
    claim.setCustomValidity("");
    const review = ClaimCourt.makeReview(claim.value, source.value, assessment.value);
    resetReview();
    document.getElementById("case-status").innerHTML = 'IN REVIEW <i></i>';
    status.textContent = "Review started.";
    const notes = [review.support, review.challenge, review.sourceCheck];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = reducedMotion ? 0 : 650;

    cards.forEach((name, index) => {
      timers.push(setTimeout(() => {
        const card = document.getElementById(name + "-card");
        card.querySelector("p").textContent = notes[index];
        card.classList.remove("pending");
        status.textContent = ["Support", "Challenge", "Source check"][index] + " is ready.";
      }, delay * (index + 1)));
    });

    timers.push(setTimeout(() => {
      const stamp = document.getElementById("verdict-stamp");
      stamp.textContent = review.verdict;
      stamp.dataset.verdict = review.verdict.toLowerCase();
      document.getElementById("verdict-explanation").textContent = review.verdict === "Unverified"
        ? "There's not enough assessed evidence here to call it."
        : "Based on your reading of the source, not an independent fact-check.";
      document.getElementById("verdict").hidden = false;
      document.getElementById("case-status").innerHTML = 'REVIEW COMPLETE <i></i>';

      const list = document.getElementById("receipt-list");
      list.replaceChildren();
      addReceiptRow(list, "CLAIM", review.claim);
      addReceiptRow(list, "SUPPORT", review.support);
      addReceiptRow(list, "CHALLENGE", review.challenge);
      addReceiptRow(list, "SOURCE CHECK", review.sourceCheck);
      addReceiptRow(list, "VERDICT", review.verdict);
      if (review.source) addReceiptRow(list, "SOURCE PROVIDED", review.source);
      document.getElementById("receipt").hidden = false;
      status.textContent = "Review complete. Verdict: " + review.verdict + ". Receipt is ready.";
    }, delay * 4));
  });

  claim.addEventListener("input", () => claim.setCustomValidity(""));
})();
