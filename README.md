# The Daily Terminal

A newspaper-style news reader for your terminal. Browse headlines, navigate sections, and read full articles — all without leaving the command line.

Built with [Ink](https://github.com/vadimdemedes/ink) (React for CLIs) and a Go backend for fast data fetching.

<!-- TODO: Add terminal screenshot/gif here -->

## Prerequisites

- [Node.js](https://nodejs.org/) >= 18
- [Go](https://go.dev/) >= 1.22
- A free [NYT API key](https://developer.nytimes.com/) (Top Stories API)

## Quick Start

```bash
# Clone the repository
git clone https://github.com/evangabe/the-daily-terminal.git
cd the-daily-terminal

# Build the Go backend and TypeScript CLI
make build

# Link the CLI globally
cd cli && npm install && npm link

# Connect your NYT account
newspaper connect nyt

# Read the news
newspaper read
```

## Usage

### Connect a news source

```bash
newspaper connect nyt
```

Prompts for your NYT API key and saves it to `~/.newspaper/config.json`.

### Read top stories

```bash
# Read the homepage
newspaper read

# Read a specific section
newspaper read --section world
newspaper read -s opinion
```

Available sections: `home`, `world`, `us`, `politics`, `business`, `technology`, `science`, `health`, `sports`, `arts`, `books`, `style`, `food`, `travel`, `opinion`.

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `↑` / `↓` | Navigate between articles |
| `Enter` | Open selected article |
| `Esc` / `q` | Go back to article list |

## Architecture

```
the-daily-terminal/
├── cli/                  # TypeScript/Ink frontend
│   ├── src/
│   │   ├── commands/     # CLI commands (connect, read)
│   │   ├── components/   # Ink UI components (Layout, Article, etc.)
│   │   └── lib/          # Config, fetcher, types
│   └── bin/              # CLI entry point + Go binary
├── server/               # Go backend
│   ├── main.go           # Entry point, subcommand routing
│   └── nyt/              # NYT API client + article scraper
└── Makefile              # Build orchestration
```

The CLI spawns a Go binary as a child process to fetch data. The Go binary handles all HTTP requests (NYT API calls and article scraping) and outputs JSON to stdout. The Ink frontend parses the JSON and renders a responsive multi-column newspaper layout.

**Why Go + TypeScript?**
- Go: fast startup, single binary, excellent HTTP stdlib — ideal for a data-fetching subprocess
- Ink/React: declarative terminal UI with flexbox layout via Yoga

## Contributing

Contributions are welcome! Here's how to get started:

### Setup

```bash
# Fork and clone the repo
git clone https://github.com/<your-username>/the-daily-terminal.git
cd the-daily-terminal

# Install dependencies
cd cli && npm install && cd ..

# Build everything
make build

# Run in dev mode (no build step for TypeScript)
cd cli && npm run dev -- read
```

### Development workflow

1. Create a branch from `master`:
   ```bash
   git checkout -b your-feature
   ```

2. Make your changes. The project has two parts:
   - **Go backend** (`server/`): `cd server && go build -o ../cli/bin/newspaper-server .`
   - **TypeScript CLI** (`cli/`): `cd cli && npm run build` (or use `npm run dev` for live reload)

3. Test your changes:
   ```bash
   make build
   newspaper read
   ```

4. Open a pull request against `master`.

### Code style

- **TypeScript**: Follow existing patterns — functional React components, named exports
- **Go**: Standard `gofmt` formatting, stdlib preferred over external deps
- Keep PRs focused — one feature or fix per PR

### Adding a new news source

The project is designed to support multiple news sources. To add one:

1. Add a new API client in `server/` (e.g., `server/guardian/client.go`)
2. Add the `connect <source>` subcommand in `cli/src/commands/`
3. Update the fetcher to route to the right backend subcommand
4. Update config types to store the new source's credentials

## Security

- API keys are stored locally in `~/.newspaper/config.json` — never committed to the repo
- The Go binary makes outbound HTTP requests only to `api.nytimes.com` and article URLs
- No telemetry, no analytics, no data collection

If you discover a security vulnerability, please email the maintainers directly rather than opening a public issue.

## License

[MIT](LICENSE)
