# Lumivox Multilingual AI Voice SaaS Platform

Lumivox provides multilingual (English, Telugu, Hindi, Tamil, Kannada, Malayalam) AI voice agents that qualification leads, book appointments, search organization knowledge bases (RAG), and sync with CRM platforms 24/7.

## Tech Stack
- **Frontend**: Next.js (App Router), React, TailwindCSS, Framer Motion
- **Backend**: FastAPI, WebSockets, SQLAlchemy
- **Data & Cache**: PostgreSQL (pgvector), Redis
- **Containerization**: Docker, Docker Compose

---

## Getting Started

### Prerequisites
- Install [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- Install [Node.js v18+](https://nodejs.org/) (for local frontend editing)
- Install [Python 3.10+](https://www.python.org/) (for local backend editing)

### Setup & Run
1. Clone the project or navigate to the directory:
   ```bash
   cd C:\Users\kasi\.gemini\antigravity\scratch\lumivox
   ```

2. Copy the environment variables:
   ```bash
   cp .env.example .env
   ```

3. Spin up the infrastructure using Docker Compose:
   ```bash
   docker compose up --build
   ```

This command builds the Next.js client, FastAPI server, setups PostgreSQL (pre-loaded with RAG vector features), and sets up Redis.

### Default Login
- **Frontend Dashboard URL**: `http://localhost:3000`
- **Demo Workspace URL**: `http://localhost:3000/demo`
- **Default Username**: `kasi@lumivox.ai`
- **Default Password**: `admin123`


## Platform architecture

Lumivox is structured as a service-oriented voice-AI product:

```text
Next.js dashboard → Python API layer → Agent/call services → Database and provider integrations
```

The frontend provides product and operations surfaces while the backend owns API behavior, authentication, agent configuration, calls, knowledge workflows, and persistence.

## Recruiter review

The project demonstrates cross-language full-stack engineering: React/Next.js for product delivery, Python APIs for service logic, Docker for repeatable environments, and domain modules for agents, calls, tenants, and knowledge.


## Interface direction

The UI direction combines responsive product design with glassmorphism surfaces, layered gradients, soft depth, and purposeful motion. 3D-inspired cards, hover elevation, clear visual hierarchy, and state-aware color help users understand the product without overwhelming the workflow. Any motion should remain responsive, keyboard-friendly, readable on small screens, and respectful of reduced-motion preferences.
