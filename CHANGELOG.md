# Changelog

## 0.4.7

### Patch Changes

- 4d341da: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 26ad943: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 206c1ff: Synchronize the current Ankhorage Devtools baseline and dependencies, and share one rollback
  implementation between failed installs and uninstall.
- d467237: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 9490c25: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 3787b5e: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 69853cc: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 52fde31: Update Ankhorage dependencies: `@ankhorage/capability`.
- dd1c625: Update Ankhorage dependencies: `@ankhorage/contracts`.
- f9d6422: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 7589e92: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 2b87a56: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 14a3b8e: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 83221c6: Update Ankhorage dependencies: `@ankhorage/contracts`.
- f746e4c: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 43f4c0e: Update Ankhorage dependencies: `@ankhorage/contracts`.
- fa9d01f: Update Ankhorage dependencies: `@ankhorage/contracts`.
- d8eaf18: Update Ankhorage dependencies: `@ankhorage/contracts`.
- e574601: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 8078f6b: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 77fbfd6: Update Ankhorage dependencies: `@ankhorage/contracts`.
- a13e4d8: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 4b3d89f: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 42dfc2e: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 4ebd725: Update Ankhorage dependencies: `@ankhorage/contracts`.
- a33600d: Update Ankhorage dependencies: `@ankhorage/contracts`.
- e06ef88: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 460498e: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 4c60435: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 4b25224: Update Ankhorage dependencies: `@ankhorage/contracts`.
- dd9ad3c: Update Ankhorage dependencies: `@ankhorage/contracts`.
- aa6f218: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 2131f59: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 5258129: Update Ankhorage dependencies: `@ankhorage/contracts`.
- d167217: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 9f0bef1: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 4dc25ca: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 5b75626: Update Ankhorage dependencies: `@ankhorage/contracts`.
- e448d81: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 4e09e74: Update Ankhorage dependencies: `@ankhorage/contracts`.
- e1f1c53: Update Ankhorage dependencies: `@ankhorage/contracts`.
- d189cd6: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 940f253: Update Ankhorage dependencies: `@ankhorage/contracts`.
- e793671: Update Ankhorage dependencies: `@ankhorage/contracts`.
- fc04678: Update Ankhorage dependencies: `@ankhorage/contracts`.
- cd69fb7: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 1258924: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 4d71767: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 0a444fd: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 3f3f71d: Update Ankhorage dependencies: `@ankhorage/contracts`.
- bfe0e4f: Update Ankhorage dependencies: `@ankhorage/contracts`.
- dd5bb52: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 06b71e1: Update Ankhorage dependencies: `@ankhorage/contracts`.
- d5c1d1e: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 78499d8: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 1701a5c: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 1e6e318: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 0678605: Update Ankhorage dependencies: `@ankhorage/contracts`.
- c2bf4f4: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 8d97d4c: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 5772497: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 01469b8: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 71baa7d: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 0.4.6

### Patch Changes

- a8b40d5: Update Ankhorage dependencies: `@ankhorage/ankh`, `@ankhorage/devtools`.

## 0.4.5

### Patch Changes

- 9cc9651: Update Ankhorage dependencies: `@ankhorage/ankh`.

## 0.4.4

### Patch Changes

- 425d6b6: Update Ankhorage dependencies: `@ankhorage/ankh`, `@ankhorage/devtools`.

## 0.4.3

### Patch Changes

- ea33de8: Use the standalone capability toolkit for capability catalog validation and comparison.

## 0.4.2

### Patch Changes

- a864653: Update Ankhorage dependencies: `@ankhorage/ankh`.

## 0.4.1

### Patch Changes

- c6854bf: Update Ankhorage dependencies: `@ankhorage/ankh`, `@ankhorage/devtools`.

## 0.4.0

### Minor Changes

- 94a3445: Publish canonical Ankh capability descriptors for Orchestrator lifecycle commands.

## 0.3.5

### Patch Changes

- 075639a: Update dependencies from Renovate pull request #84.

## 0.3.4

### Patch Changes

- e44ed47: Update dependencies from Renovate pull request #80.

## 0.3.3

### Patch Changes

- dd5a3b0: Declare `uninstall` as a valid single-token alias for `module remove` so the Ankh provider manifest passes validation.

## 0.3.2

### Patch Changes

- f2a7522: Publish the existing Orchestrator command provider through canonical package metadata and
  synchronize the current Devtools repository policy and managed Ankhorage skills.

## 0.3.1

### Patch Changes

- ff3abb8: Restore the exact pre-reconfiguration file contents when reconfiguration fails, so externally edited module-owned resources are not replaced by stale install-time ledger snapshots.

## 0.3.0

### Minor Changes

- 182be7c: Add deterministic module lifecycle queries and explicit reconfiguration. `listModules()` and `getModule()` now expose registered, installed, dependency, dependent, config, and unavailable-module state without UI concepts. Installing an already installed module now fails with guidance to use `reconfigureModule()`, which restores the previous ledger config and owned outputs when applying the new configuration fails.

## 0.2.4

### Patch Changes

- 04f8ed5: Update package metadata.

## 0.2.3

### Patch Changes

- c117437: Expose orchestrator module lifecycle commands through an Ankh provider manifest.

## 0.2.2

### Patch Changes

- b502f8e: Update DEVTOOLS

## 0.2.1

### Patch Changes

- b202dde: add release workflow

## 0.2.0

### Minor Changes

- c713de6: Initial standalone orchestrator engine with module planning, dependency resolution, ledger-backed install and removal, and internal filesystem/package execution helpers.

### Patch Changes

- b819bed: update bun types
- f77c85d: Update the changeset config to make the repo access 'public'

## 0.1.2

### Patch Changes

- Add the first changelog entry and refresh the README with the current package positioning, usage snippet, and reversible-installation messaging.
