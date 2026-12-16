# Claim Court

Claim Court is a small, private thinking tool that gives a tech claim a fair reading, a challenge, and a source check before producing a verdict and a shareable-context receipt.

## Run locally

Open `index.html` in a modern browser. No installation, account, API key, server, or network connection is needed.

Enter a claim or choose a labeled sample, optionally add a source reference and your assessment of it, then select **Review this claim**. The cards appear in order before the verdict and receipt.

[Watch the 20-second demo](demo/claim-court-demo.webm).

## About the verdict

Claim Court does not open links, evaluate source contents, or independently fact-check claims. The notes are prompts for closer reading, not research findings. With a source reference, the verdict reflects your selected assessment: supports gives **Supported**, contradicts gives **Disputed**, and unsure gives **Unverified**. Without a source, the verdict is always **Unverified**. A reference alone does not establish that it is reliable or primary.

## Tests

With Node.js installed, run `node --test review.test.js`.

## License

MIT. See [LICENSE](LICENSE).
