# hungry-douzi-api

Backend API for the Hungry Douzi macro tracker.

## Stack
NestJS · Fastify · TypeORM · Zod · Pino · TypeScript

## Local development

```bash
nvm use
npm install
cp .env.example .env.local   # then fill in values
npm run migration:run
npm run start:dev
```

## Scripts

| Command | Purpose |
|---|---|
| `npm run start:dev` | Start with watch mode (http://localhost:3000) |
| `npm run build` | Production build → `dist/` |
| `npm test` | Vitest |
| `npm run migration:run` | Apply DB migrations |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |

## License

All Rights Reserved. See `LICENSE`.
