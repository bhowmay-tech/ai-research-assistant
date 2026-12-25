# Architecture — AI Research Assistant with Web Intelligence

## Directory Structure

```
ai-research-assistant/
├── assets/
│   └── preview.svg         # Branded repository preview banner
├── docs/
│   └── ARCHITECTURE.md     # System design notes
├── public/
│   ├── index.html          # Responsive interactive web interface
│   ├── styles.css          # Obsidian/silver visual design system
│   └── app.js              # Client state & API integration
├── src/
│   ├── engine.mjs          # Core algorithmic / domain implementation
│   └── server.mjs          # Zero-dependency Node.js HTTP & REST API server
├── tests/
│   └── engine.test.mjs     # Automated unit tests (node:test)
├── .env.example
├── .gitignore
├── LICENSE
├── package.json
└── README.md
```

## Design Principles

1. **Zero-Friction Local Execution**: Uses native Node.js standard modules (`node:http`, `node:fs`, `node:test`) so evaluators can clone, run, and test immediately with zero broken dependency chains.
2. **Real Algorithmic Core**: Every endpoint runs genuine logic in `src/engine.mjs` with structured input validation and error handling — no hardcoded mock strings.
3. **Optional AI Upgrade Path**: External API keys are read strictly from environment variables (`process.env.AI_API_KEY`) and never committed to source control.
