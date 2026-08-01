# Architecture

## Overview

This document describes the high-level architecture of Pulse-commerce (Shopify theme). It covers the major components, responsibilities, and data flows.

## Components

- Theme (Liquid templates)
  - Layouts, sections, snippets, and assets.
- Build toolchain
  - Tooling for compiling assets (SCSS/JS), optimizing images, and generating theme bundles.
- CI/CD
  - Automated checks, linting, tests, and deployment to Shopify.
- Local development
  - Shopify CLI / theme serve for previewing changes locally.

## Data flow

1. Developer edits theme files locally.
2. Build step compiles assets and runs linters.
3. CI runs tests and packaging.
4. Deployment uploads the theme to the Shopify store.

## Decisions & trade-offs

- Keep logic in Liquid + lightweight JS; avoid heavy client-side frameworks to preserve theme performance.
- Use Shopify CLI for development to match platform behavior.

## Diagrams & references

(Include architecture diagrams here — add links to diagrams or embed images.)

## Contributing

If you change core architecture, update this file and note the rationale in the commit message.