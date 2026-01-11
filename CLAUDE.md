# OpenCode Conductor

A web-based conductor.build clone that runs locally without installation. Run multiple AI coding agents in parallel workspaces with a clean web interface.

## Usage

```bash
bunx opencode-conductor
```

Then open http://localhost:3000 in your browser.

## Features

- **Parallel AI Agents**: Run multiple Claude Code/Claude.ai instances simultaneously
- **Isolated Workspaces**: Each agent gets its own git worktree
- **Real-time Monitoring**: See what each agent is working on at a glance
- **Code Review**: Built-in diff viewer for reviewing and merging changes
- **Local Only**: Everything runs locally on your machine, no cloud dependencies
- **Modern UI**: Clean, responsive interface built with React and Tailwind

## Architecture

- **Backend**: Bun HTTP server with WebSocket support
- **Frontend**: React with TypeScript and Tailwind CSS
- **Git Integration**: Automatic worktree management per agent
- **Real-time**: WebSocket communication for live updates

## Development

Install dependencies:
```bash
bun install
```

Run in development mode:
```bash
bun --hot src/index.ts
```

Build for production:
```bash
bun build src/index.ts --outdir dist
```

## Project Structure

```
src/
├── index.ts          # Main server entry point
├── api/              # API routes
├── components/       # React components
├── pages/           # Main UI pages
├── services/        # Business logic services
└── types/           # TypeScript definitions
```

## Why This Exists

Conductor.build is Mac-only and requires installation. This project provides a cross-platform, web-based alternative that works anywhere Bun runs, with zero installation beyond the bunx command.