# 003 Browser CSV Parser

## Status

Accepted

## Context

TickTick backups are CSV files, but the real export includes metadata lines before the table header and task content can include commas or multiline text. The parser needs to run in the browser and handle normal CSV escaping correctly.

## Decision

Use Papa Parse for browser-side CSV parsing.

The parser implementation should detect and skip TickTick metadata lines before the header row, then parse the remaining CSV using the real header columns.

## Consequences

- The app avoids owning low-level CSV edge cases such as quoted commas and multiline fields.
- CSV import can run fully in the browser without a backend.
- Parser tests should cover TickTick metadata preamble handling in addition to normal CSV parsing.
