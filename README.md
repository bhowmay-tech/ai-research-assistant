# AI Research Assistant with Web Intelligence

![AI Research Assistant with Web Intelligence Preview](./assets/preview.svg)

> **Research AI (MAJOR PROJECT 02)** · Part of the [BHOWMAVERSE](https://github.com/bhowmay-tech/bhowmaverse) Project Ecosystem by **Gagan Sai Sarva Bhowma**.

## Problem Statement

Reading dozens of articles and papers to answer a technical question makes source verification slow and error-prone.

## Solution

Indexes a multi-source knowledge corpus using true BM25 ranking (term saturation + length normalization), groups corroborated claims across sources, detects consensus vs single-source points, and outputs a structured research brief with citations.

## Key Features

- Genuine BM25 information retrieval scorer
- Cross-source evidence corroboration & confidence badge
- Structured research brief (Summary, Key Findings, Citations)
- Add custom source URLs/snippets live for indexing
- Optional external web/LLM key hook via AI_API_KEY

## Architecture

```mermaid
flowchart LR
  UI["Interactive Web UI (HTML/CSS/JS)"] --> API["Node.js REST API (server.mjs)"]
  API --> ENGINE["Core Engine (src/engine.mjs)"]
  ENGINE --> DEMO["Deterministic Local Demo / Algorithmic Mode"]
  ENGINE -. Optional env key .-> EXT["External AI API (Optional)"]
```

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for module responsibilities and extension points.

## Tech Stack

- **Node.js**
- **BM25 Retrieval**
- **Citation Synthesis**
- **REST API**
- **HTML/CSS/JS**

## Getting Started

### Prerequisites
- Node.js **18+** (zero external npm install required — runs natively using Node built-ins)

### Installation & Run

```bash
git clone https://github.com/bhowmay-tech/ai-research-assistant.git
cd ai-research-assistant
cp .env.example .env   # optional — demo/algorithmic mode works out of the box
npm start
```

Open **http://localhost:4202** in your browser.

### Run Automated Tests

```bash
npm test
```

## Environment Variables (Optional)

| Variable | Description | Default |
|---|---|---|
| `PORT` | HTTP server port | `4202` |
| `AI_API_KEY` | Optional external AI API key for enhanced synthesis | _(not set — local engine active)_ |

> Never commit `.env` files or API keys.

## License

MIT License — see [LICENSE](./LICENSE).
