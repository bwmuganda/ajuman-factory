# Ajuman Engineering Constitution - Architecture Rules

## Core Toolchain
- **Language**: ONLY TypeScript is permitted.
- **Frontend Stack**: ONLY Next.js (Web) and Expo (Mobile) are allowed.
- **Backend Infrastructure**: ONLY Supabase backend solutions are authorized.

## Operational Boundaries
- **Dependency Management**: NO dependency upgrades without explicit human approval.
- **Package Control**: NO random package installations allowed. 
- **Framework Locking**: NO new frameworks can be introduced to the system.

## Structural Standards
- **Monorepo Strategy**: ALL shared code MUST reside inside the `packages/` directory.
- **API Integrity**: ALL application interfaces and APIs must be strictly typed.
- **Environment Management**: ALL environment variables must remain centralized.
