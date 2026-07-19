# Radar PRO

**Open Source Intelligence Platform**

Discover promising GitHub projects before they become popular.

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![CI](https://github.com/radar-pro/radar-pro/actions/workflows/ci.yml/badge.svg)](https://github.com/radar-pro/radar-pro/actions/workflows/ci.yml)
[![Deploy](https://github.com/radar-pro/radar-pro/actions/workflows/deploy.yml/badge.svg)](https://github.com/radar-pro/radar-pro/actions/workflows/deploy.yml)
[![Discord](https://img.shields.io/badge/chat-discord-7289da.svg)](https://discord.gg/radar-pro)
[![Twitter](https://img.shields.io/badge/twitter-@radar_pro-1DA1F2.svg)](https://x.com/radar_pro)

---

## Vision

Radar PRO is an Open Source Intelligence (OSINT) platform for GitHub. We continuously analyze repositories, contributors, community dynamics, code evolution, and technology trends to detect rising open source projects — weeks before they become popular.

It's the Bloomberg Terminal for Open Source.

## Why

The open source discovery problem is broken:

- **200M+ repositories** on GitHub — finding quality projects is noise filtering
- **GitHub Trending shows the past**, not the future
- **Star counts** favor established projects, not promising newcomers
- **Discovery is fragmented** across Twitter, newsletters, Reddit, and word of mouth

Radar PRO is the unified intelligence layer.

## Architecture

```
┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│  Data       │  │  Signal     │  │  Scoring    │  │  Prediction │  │  API &      │
│  Ingestion  │→│  Processing  │→│  Engine     │→│  Engine     │→│  Dashboard  │
│  (Workers)  │  │  (D1/KV)    │  │  (Workers)  │  │  (ML)       │  │  (Pages)    │
└─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘
```

## Intelligence Signals

We analyze 12+ signals across five dimensions:

| Category | Signals |
|----------|---------|
| Code | Commit velocity, PR throughput, Documentation quality |
| Community | Contributor diversity, Issue resolution, Community responsiveness |
| Growth | Star growth velocity, Release cadence, Fork activity |
| Technology | Dependency analysis, Technology innovation score |
| Market | Market alignment, Trend correlation |

## Stack

- **Frontend:** React 19 + TypeScript + Vite
- **Styling:** SCSS Modules with design tokens
- **Animation:** Motion (Framer Motion)
- **State:** Zustand
- **Icons:** Iconify
- **Infrastructure:** Cloudflare Pages (free tier)

## Getting Started

```bash
# Clone
git clone https://github.com/radar-pro/radar-pro.git
cd radar-pro

# Install
npm install

# Dev
npm run dev

# Build
npm run build

# Preview
npm run preview
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## Sponsors

Support Radar PRO through [GitHub Sponsors](https://github.com/sponsors/radar-pro).

## License

MIT — see [LICENSE](LICENSE).

---

*Built with ❤️ for the open source community.*
