// File: README.md

# Website Flaw Analyzer 🕵️‍♂️

A simple Node.js-based CLI tool to audit websites using Google Lighthouse.

## Features

- Runs a Lighthouse audit on a given URL
- Extracts key scores: Performance, Accessibility, SEO, Best Practices
- Saves:
  - Full Lighthouse report (`report.json`)
  - Clean summary of scores (`summary.json`)
- Console output of results in a table format

## Requirements

- Node.js (v14+ recommended)
- Google Chrome (for Lighthouse to run headless)

## Installation

```bash
npm install
```

> This tool uses `npx lighthouse` internally, which doesn't require separate install.

## Usage

```bash
node index.js https://example.com
```

## Output

- `report.json`: Full Lighthouse audit output
- `summary.json`: Simplified metrics for performance, accessibility, SEO, and best practices

## .gitignore

Make sure to ignore:

```gitignore
node_modules/
report.json
summary.json
```

## License

MIT
