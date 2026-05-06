# chokoforge

> AI-driven development engine

## Dedup Fixture

This project uses dedup fixtures to ensure deterministic test runs and avoid redundant fixture generation.

When authoring tests or fixtures, apply the dedup pattern:
- Use content-addressing or deterministic IDs for fixture data
- Reuse existing fixtures across test suites where semantically appropriate
- Document fixture dependencies to aid maintenance

See individual test files for dedup fixture examples.