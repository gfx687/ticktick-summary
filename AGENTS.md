# AGENTS.md

## Documentation structure

This project's documentation lies in the `docs/` folder.

- [specs](docs/specs/SPECS.md) - feature specs and acceptance criteria
- [decisions](docs/decisions/DECISIONS.md) - architecture decision records
- [todos](docs/todos/TODO.md) - implementation task management

## Documentation workflow

- Start new product work with a feature spec in `docs/specs/`.
- Create implementation todos in `docs/todos/` after the spec is clear.
- When a spec or todo changes status, update directly linked docs if their status is now stale.
- Record a decision in `docs/decisions/` only for technical choices that will matter later.
- Update the relevant index table whenever adding a spec, decision, or todo file.
- Keep docs lightweight; do not add new documentation categories unless they are explicitly needed.
