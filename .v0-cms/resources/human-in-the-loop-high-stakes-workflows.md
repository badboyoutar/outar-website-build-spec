---
title: Human-in-the-Loop Architecture for High-Stakes Workflows
description: Place human review where uncertainty, impact and authority require it, and make each approval meaningful, traceable and reversible where possible.
status: published
order: 5
topic: Governance
tags:
  - Human oversight
  - Governance
  - Auditability
---

## Design the handoff around a decision

“Human in the loop” is not a control by itself. Define which decisions a person must make, what evidence they need, what the system may do before approval and what happens when a review is delayed or rejected.

A reviewer should see the proposed action, its source evidence, relevant rules, uncertainty and expected downstream effect. Avoid asking people to approve a result they cannot inspect or to repeatedly confirm routine steps without a clear risk reason.

## Separate preparation from authority

An automated system can classify, extract, compare, draft or assemble a recommendation while a person retains authority over financial, contractual, safety-related or otherwise consequential outcomes. Permissions should be scoped to the task. Approval should bind to the specific action and data version reviewed, not to a broad future instruction.

Set thresholds using evaluation evidence and process risk. Low-confidence matches, missing documents, conflicting values and out-of-policy cases should enter a review queue. If the system cannot reach an allowed state, it should stop safely rather than invent a default.

## Make review auditable

Record the relevant input versions, system output, evidence shown, decision, reviewer identity and timestamp under the organisation’s retention policy. Provide a way to correct an outcome and feed the correction into evaluation without treating every individual override as a universal rule.

A good control is observable and testable. Exercise approval, rejection, timeout, reassignment and permission-denied paths before release, then monitor reviewer workload and unresolved exceptions in operation.
