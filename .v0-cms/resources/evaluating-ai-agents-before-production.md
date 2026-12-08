---
title: How to Evaluate an AI Agent Before Production
description: Evaluate agents against real tasks, tool permissions, recovery paths and measurable acceptance criteria before they can affect business systems.
status: published
order: 3
topic: Evaluation
tags:
  - Agent evaluation
  - Reliability
  - Production engineering
---

## Evaluate the task, not the conversation

A fluent answer does not show that an agent completed its objective. Define success in terms of the business task: the required output, allowed actions, evidence needed, and conditions that should cause a safe stop or escalation.

Build a representative evaluation set from historical work. Include ordinary cases, incomplete inputs, conflicting documents, unusual formats, permission failures and cases where the correct action is to ask a person. Keep a held-out set for release checks so tuning does not quietly turn the evaluation into a memorised demonstration.

## Score every important boundary

Measure task completion and output correctness separately from tool selection, argument validity, policy compliance and escalation quality. For systems that write to other services, verify that the agent acts only within its authorization and that retries do not duplicate an external effect.

Review traces containing the objective, tool inputs and outputs, source references, decisions and final result. Redact secrets and unnecessary personal data. A trace should help explain a failure without becoming a second uncontrolled copy of sensitive information.

## Test recovery and change

Simulate timeouts, malformed responses, rate limits, unavailable dependencies and interrupted workflows. Check that the agent can stop, retry safely, use a permitted fallback or hand off with enough context. Re-run the suite when prompts, models, tools, permissions or schemas change.

Production readiness is a release decision against agreed thresholds and risk controls. It is not a claim that an agent will never fail. Start with bounded tasks, observable outcomes and human approval for consequential actions, then expand only when evidence supports it.
