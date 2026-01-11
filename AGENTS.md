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
- **Modern UI**: Clean, responsive interface built with HTMX and vanilla JavaScript

## Architecture

- **Backend**: Bun HTTP server with Hono framework
- **Frontend**: HTML with HTMX for dynamic interactions
- **Database**: SQLite with Drizzle ORM for data persistence
- **Git Integration**: Automatic worktree management per agent
- **RESTful API**: Clean REST endpoints for all operations

## Current Implementation Status

### ✅ Completed Features
- **Repository Management**: Users can add local repositories via directory picker
- **Database Schema**: Set up repositories and agents tables with Drizzle ORM
- **RESTful Endpoints**: Clean REST routes (`GET /repositories`, `POST /repositories`)
- **HTML Frontend**: Simple HTMX-powered interface for repository selection
- **Local Directory Support**: Users select directories directly, no cloning required

### 🚧 In Progress
- Basic agent creation and management
- Git worktree integration for isolated agent workspaces

### 📋 Planned Features
- Agent task assignment and monitoring
- Real-time status updates via WebSockets
- Diff viewer for code review
- Agent session management (Claude Code integration)
- Multiple parallel agents with UI dashboard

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
├── index.html              # Main HTML frontend
├── package.json            # Dependencies and scripts
├── src/
│   ├── index.ts           # Main server entry point with Hono
│   ├── api/
│   │   └── repositories.ts # Repository CRUD endpoints
│   ├── db/
│   │   ├── index.ts       # Database connection setup
│   │   └── schema.ts      # Drizzle ORM schemas
│   └── services/
│       └── git.ts         # Git operations helper
└── AGENTS.md              # This documentation file
```

## Database Schema

### repositories
- `id`: Primary key
- `name`: Repository display name
- `path`: Local filesystem path
- `createdAt`: Timestamp

### agents (planned)
- `id`: Primary key
- `name`: Agent identifier
- `status`: Current state (idle, working, etc.)
- `repositoryId`: Foreign key to repositories
- `worktreePath`: Path to agent's isolated worktree
- `createdAt`: Timestamp

## API Endpoints

- `GET /` - Serve the main HTML interface
- `GET /repositories` - List all repositories (returns HTML)
- `POST /repositories` - Add new repository via directory upload
- `GET /api/health` - Health check endpoint

## Why This Exists

Conductor.build is Mac-only and requires installation. This project provides a cross-platform, web-based alternative that works anywhere Bun runs, with zero installation beyond the bunx command.

## Design Principles

1. **Simplicity First**: Minimal dependencies, straightforward architecture
2. **Local Only**: No cloud services, all data stays local
3. **RESTful Design**: Clean, predictable API endpoints
4. **Progressive Enhancement**: Basic HTML with JavaScript enhancements
5. **Zero Installation**: Works with just `bunx` command