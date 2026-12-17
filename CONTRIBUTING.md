# Contributing

Thanks for helping keep this list useful. This is a community-curated catalog of desktop AI assistants, and additions, corrections, and removals are all welcome.

Please read these guidelines before opening a pull request.

## Submission format

Each entry must follow this exact format:

```
- **[Product Name](https://example.org)** 🍎 🪟 — Summarizes meeting notes.
```

Rules:

- The product name links to the product's official website, not a marketing landing page or affiliate link.
- The description is one sentence, factual, and under 120 characters.
- Use badges from the README legend before the em dash. Include a platform badge.
- Entries are added in alphabetical order within their category, unless the category has its own ordering rule documented at the top.
- Omit other badges, promotional emoji, pricing and screenshots.

## Local checks

With Python 3.10+, run `python3 catalog.py --check` and `python3 -m unittest` at the repository root. The validator checks the main catalog between the first category and the use-case index. It flags malformed bullets, missing platforms and duplicate names within a category. Keep both boundary headings in sync with catalog.py.

Reviewers still check the official URL, platform evidence, release date, disclosure, alphabetical placement and neutral language manually. Include supporting links in your PR.

## Neutrality

This list aims to be neutral. We describe what a product does, not what its marketing team wishes you'd say.

Avoid:

- Superlatives ("best", "leading", "revolutionary", "next-gen")
- Comparisons to competitors ("better than X", "the X alternative")
- Marketing slogans copied verbatim from the product's homepage
- Adjectives like "powerful", "seamless", "intuitive", "innovative"

Stick to verbs and nouns: "Generates", "Transcribes", "Summarizes", "Runs locally", "Integrates with Gmail".

## No self-promotion language

Maintainers and people associated with a product may submit it, but submissions must read like any neutral third-party entry. We will edit promotional language out before merging, or ask you to revise.

If you are submitting your own product, disclose this in the PR description. It will not affect whether the entry is accepted, but it speeds up review.

## Proposing a new category

Categories should be broad enough to fit at least three actively-maintained products and distinct enough that products clearly belong in one or the other.

To propose a new category:

1. Open an issue first using the "Add a product" template, explaining the category and listing at least three products that would belong in it.
2. Wait for a maintainer to confirm before opening a PR.
3. In the PR, update both the table of contents and add the new section in the same alphabetical position.

## Link rot policy

Dead links are removed on sight. If you notice a 404 or a domain that's been parked, open an issue or a PR removing the entry. Acquired products that still operate under a new URL should be updated, not removed.

## Inclusion criteria

A product qualifies for the list if:

- It has a public v1 release
- It has a website with documentation and a way to install or sign up
- It is actively maintained — last release or update within the past 12 months
- It is meaningfully AI-powered, not just AI-branded

Discontinued products are removed.

Run both commands locally before merging. The Catalog workflow is also available on demand from the Actions tab. To review a proposed README without executing contributor code, use the checker from your trusted checkout with `python3 catalog.py --check --file path/to/proposed/README.md`.

## Web directory

After editing README listings, run `python3 build_directory.py` and commit the regenerated `web/catalog.json` and `web/catalog.csv` with the change. Run `python3 -m unittest` to check both exports. For local use, serve the web folder with `python3 -m http.server 9000 --bind 127.0.0.1 --directory web` and visit http://127.0.0.1:9000/. To update the hosted snapshot, publish the contents of web as the static site root.
