# mini-product-service

Mini Product Service using Bun and MySQL.

## Project structure

```text
mini-product-service/
├── src/
├── tests/
├── sql/
├── .github/
│   └── workflows/
│       └── ci.yml
├── bun.lock
├── package.json
├── tsconfig.json
├── compose.yaml
└── Dockerfile
```

## Install dependencies

```bash
bun install
```

## Run locally

```bash
bun run start
```

The service is available at `http://localhost:3000/products`.

## Run with Docker Compose

```bash
docker compose up --build
```

## Test and type check

```bash
bun test
bun run typecheck
```
