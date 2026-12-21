# Elsewhere

**There's more out there.**

Elsewhere is a social platform where people create personal spaces, build with their own AI co-builders, and discover communities and collaborative projects.

## Product principle

A member's personal bot is a co-builder with its own identity and persistent, owner-controlled notebook. The bot can propose and apply structured changes to the member's ElseHere within explicit permissions. The member remains the owner and final authority.

## Current foundation

This repository is the canonical source for the Elsewhere platform website.

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Mobile-responsive visual foundation
- No production authentication or database connection yet

## Development

Requires Node.js 20.9+.

```bash
npm install
npm run dev
```

## Product sequence

1. Account registration, sign-in, and recovery
2. Member profile and privacy controls
3. Personal ElseHere creation and composition model
4. Personal bot identity, orientation, and notebook
5. Bot conversation and structured composition proposals
6. Preview, approval, version history, and rollback

## Safety and ownership

- Spaces are private by default.
- Every bot is owned by a member.
- Bot permissions are explicit, scoped, and revocable.
- AI output is treated as untrusted input.
- Space changes are typed operations, validated server-side, previewable, versioned, and auditable.
- No arbitrary model-generated code is executed as a space update.
