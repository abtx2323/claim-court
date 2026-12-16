(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.ClaimCourt = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const samples = [
    {
      claim: "A longer password is always a stronger password.",
      support: "Length can make a password harder to guess, especially when it is unpredictable.",
      challenge: "“Always” is doing a lot of work. Predictability, reuse, and how the password is stored matter too.",
      sourceNeed: "A primary source would need to compare password strength under clearly stated assumptions, including how guesses are made."
    },
    {
      claim: "Private browsing makes you invisible online.",
      support: "Private browsing can limit what a browser saves on the device after a session.",
      challenge: "Local browsing history and visibility to websites or network operators are different things.",
      sourceNeed: "A browser's own documentation would need to explain exactly what private browsing does and does not conceal."
    },
    {
      claim: "More features always make software better.",
      support: "Additional features can make a tool more useful for people who need those capabilities.",
      challenge: "More is not automatically better: complexity, performance, and the needs of the user also matter.",
      sourceNeed: "A primary study or product evaluation would need to define “better” and compare outcomes for the people using the software."
    }
  ];

  function verdictFor(source, assessment) {
    if (!String(source || "").trim()) return "Unverified";
    if (assessment === "supports") return "Supported";
    if (assessment === "contradicts") return "Disputed";
    return "Unverified";
  }

  function makeReview(claim, source, assessment) {
    const cleanClaim = String(claim || "").trim();
    const cleanSource = String(source || "").trim();
    if (!cleanClaim) throw new Error("Please enter a claim to review.");
    const sample = samples.find((item) => item.claim === cleanClaim);
    return {
      claim: cleanClaim,
      support: sample ? sample.support : "A charitable reading is that the claim describes something that can happen under relevant conditions. Consider what those conditions might be.",
      challenge: sample ? sample.challenge : "Check the scope: does the claim hold in every situation, or only for specific conditions, users, or definitions?",
      sourceCheck: (sample ? sample.sourceNeed : "A primary source would need to directly test or document this specific claim, with enough context to assess its limits.") +
        (cleanSource ? " A source reference was provided; its contents have not been checked by this app." : " No source was provided."),
      verdict: verdictFor(cleanSource, assessment),
      source: cleanSource
    };
  }

  return { samples, verdictFor, makeReview };
});
