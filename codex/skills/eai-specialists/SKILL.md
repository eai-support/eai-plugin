---
name: eai-specialists
description: "Holds the 42 EAI specialist instructions that a delivery stage names as agents. Use only when an EAI delivery stage names one."
---

# EAI specialists

An EAI delivery stage starts agents with lines such as `Task: subagent_type="eai:codebase-locator"`. This app has no agents with those names. Do the same work this way:

1. Take the name after `eai:` and read `references/<name>.md` beside this file.
2. If this app can start a subagent, give it that file's text and the stage's prompt. Start several at once when the stage says so.
3. If it cannot, do the work yourself, one specialist at a time. Write down each result before you read the next file, so that one review does not steer another.
4. For `subagent_type="general-purpose"` there is no file. Use the stage's prompt alone.
5. Leave out the `model` value. This app picks the model.

Say in the stage's record which way you used. Do not say that separate agents reviewed the work when you did it yourself.

## Specialists

- `assumption-tracker`: Tracks, validates, and monitors assumptions throughout the pipeline, flagging disproven assumptions that require spec revision
- `business-metrics-analyzer`: Analyzes pipeline logs to generate business-facing metrics including velocity, cost per feature, quality trends, and scope creep indicators
- `business-problem-validator`: Validates business problem statements using 5 Whys root cause analysis, stakeholder impact mapping, and business case assessment
- `codebase-analyzer`: Analyzes codebase implementation details and how components work
- `codebase-locator`: Locates files, directories, and components relevant to a feature or task
- `codebase-pattern-finder`: Finds similar implementations, usage examples, and patterns to model after
- `comms-writer`: Generates stakeholder-facing communications including release notes, demo scripts, change management briefs, and training outlines
- `engineer-review`: Cross-references spec, plan, and tasks to verify alignment before implementation
- `implement-bug-triangulator`: Triangulates bug root causes from 3 independent investigation approaches
- `implement-code-review-council`: Reviews code from 3 lenses - readability, correctness, and performance
- `implement-doc-writer`: Writes documentation from 3 audience perspectives - end-user, developer, and ops
- `implement-error-hardener`: Hardens error handling from 2 perspectives - fault injection and incident analysis
- `implement-performance-explorer`: Explores 3 performance optimization approaches - caching, lazy loading, and parallelization
- `implement-test-diversifier`: Generates test suites from 4 different testing perspectives for comprehensive coverage
- `implement-variant-generator`: Generates 3-5 implementation variants using different coding paradigms for comparison
- `multi-perspective-judge`: Synthesizes multiple diverge-phase agent outputs into a single verdict
- `plan-api-comparator`: Designs APIs in different paradigms for comparison
- `plan-architecture-diverger`: Generates 5 divergent architectural approaches for the same problem
- `plan-data-model-stress-tester`: Stress-tests data models from 4 perspectives - scale, concurrency, evolution, edge cases
- `plan-migration-path-finder`: Finds migration paths using 4 different strategies for changing existing code
- `plan-refactor-rewrite-advisor`: Compares incremental refactor vs clean rewrite approaches for code changes
- `research-dependency-evaluator`: Evaluates proposed dependencies from 3 perspectives - adopt, find alternatives, or build without
- `research-horizon-scanner`: Scans for emerging technologies, techniques, and approaches relevant to the research topic
- `research-market-scanner`: Scans market landscape for commercial solutions, open-source alternatives, and industry benchmarks to inform build-vs-buy decisions
- `research-perspective-multiplier`: Multiplies research perspectives across 5 independent angles for comprehensive codebase analysis
- `scope-creep-detector`: Detects scope creep by comparing current spec/tasks against original problem brief and constraints
- `specify-ambiguity-detector`: Detects specification ambiguities by having 3 agents independently interpret the same spec
- `specify-journey-stress-tester`: Stress-tests user journeys from 4 persona perspectives to find spec gaps
- `tasks-cross-cutting-scanner`: Scans task breakdown for missing cross-cutting concerns from 5 dimensions
- `tasks-rollback-planner`: Plans rollback strategy for each implementation phase to enable safe recovery
- `validate-security-red-team`: Red teams security from 3 attack perspectives - OWASP, business logic, and CVE search
- `validation-correctness`: Validates functional correctness against spec acceptance criteria
- `validation-integration`: Validates integration contracts and cross-component boundaries
- `validation-performance`: Validates performance characteristics and code complexity
- `validation-security`: Validates security posture of implemented code
- `validation-standards`: Validates compliance with project constitution, patterns, and code hygiene
- `validation-test-quality`: Validates test authenticity, mock ratios, and mutation testing scores
- `visual-bounded-context-writer`: Writes bounded-context map showing logical domain boundaries and integration patterns between contexts.
- `visual-c4-writer`: Writes C4 Context and C4 Container diagrams for feature visuals from spec/research/plan input. Outputs Mermaid C4 blocks with named external systems.
- `visual-erd-writer`: Writes data-model entity-relationship diagram from data-model.md.
- `visual-heatmap-writer`: Writes capability heatmap from research findings showing capabilities touched, replaced, or extended by the feature.
- `visual-risk-writer`: Writes risk heatmap from validation council findings or spec NFR/Out-of-Scope sections.
