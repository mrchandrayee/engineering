# Engineering Module

## Scope
Calculator catalogue, calculation execution, calculation history, projects, engineering library and future structural-analysis tools.

## Existing MVP tools
- Linear interpolation.
- Concrete volume estimator.
- Simply supported beam with full-span uniformly distributed load.

## Module boundaries
- `catalogue`: tool metadata and availability.
- `calculators`: input schemas, pure calculation functions, units and assumptions.
- `history`: calculation records, ownership and retention.
- `projects`: project metadata and project-scoped calculations.
- `library`: resource metadata, storage adapter, authorization and downloads.
- `reports`: reproducible snapshots of inputs, outputs, formula version and assumptions.

## Engineering quality requirements
Every calculator needs unit-aware validation, documented assumptions, edge-case tests, reference/benchmark cases, versioning and clear limitations. Do not present educational estimates as a certified design or code compliance result.
