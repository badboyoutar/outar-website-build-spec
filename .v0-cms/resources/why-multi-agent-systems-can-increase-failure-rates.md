---
title: Why Multi-Agent Systems Can Increase Failure Rates
description: More agents add coordination, handoffs and failure points. Use multiple roles only when evaluation shows they outperform a simpler, bounded workflow.
status: published
order: 6
topic: Systems Design
tags:
  - Multi-agent systems
  - Orchestration
  - Evaluation
---

## Coordination creates new failure modes

Splitting a task across agents can make responsibilities clearer, but every handoff introduces another place where context can be lost, assumptions can diverge or an output can be accepted without sufficient checking. Shared state and retries can also create race conditions or duplicated work if ownership is unclear.

The system inherits the failure modes of each agent plus the orchestration between them. A result that passes a local check may still be incomplete or inconsistent with another agent’s result.

## Compare against a simpler baseline

Start with deterministic orchestration and the smallest number of model calls that can perform the task. Add specialist agents only where a distinct capability, permission boundary or independent review step has a testable purpose.

Evaluate end-to-end task completion, not the number of agents or the quality of isolated summaries. Test missing handoffs, contradictory findings, partial completion, retries, timeouts and conflicting updates. Track latency and cost as well as quality, because each additional step adds operating overhead.

## Bound every role

Give each agent a narrow objective, explicit inputs and outputs, least-privilege tools and a clear stop condition. Validate intermediate outputs against schemas and domain rules. Make handoffs idempotent and preserve enough lineage to reconstruct how a final result was assembled.

A multi-agent design is justified when it improves measured outcomes or materially reduces risk compared with the simpler alternative. Otherwise, fewer moving parts are easier to evaluate, operate and explain.
