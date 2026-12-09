---
title: Automating BOQ and Engineering Drawing Reconciliation
description: A controlled method for comparing bills of quantities with drawing schedules while preserving revision context, units, tolerances and reviewer evidence.
status: published
order: 2
topic: Reconciliation
tags:
  - Construction
  - Engineering drawings
  - Bills of quantities
---

## Start by defining what is being compared

A bill of quantities (BOQ) and an engineering drawing do not always describe work in the same way. Before comparing values, identify the project, package, discipline, document revision and relevant measurement basis. A quantity comparison across mismatched revisions can produce a convincing but invalid exception.

## Build a canonical comparison model

Represent each line with stable fields such as project element, location, material or work type, unit, quantity and source reference. Normalise spelling and abbreviations only where the mapping is explicit. Keep the original description alongside the normalised value so reviewers can see what changed.

Matching can combine deterministic keys—such as drawing number, grid, level or item code—with semantic similarity for descriptions. A weak or one-to-many match should be labelled uncertain, not silently forced into a single pair.

## Apply engineering rules, not generic guesswork

Compare only compatible units and defined scopes. Apply project-approved tolerances, quantity formulas and exclusions. Where values differ, show both source values, their revisions and the precise page, schedule or BOQ row used. If a rule depends on an assumption, make that assumption visible.

## Keep approval with the project team

The output should be an exception register for a qualified reviewer: matched items, discrepancies, missing evidence and uncertain links. Review decisions can inform later evaluation, but should not automatically change a commercial quantity or issue a contractual instruction.

A useful pilot begins with a representative, labelled package and agreed acceptance criteria. Track match quality, reviewer agreement and time to resolve exceptions before expanding to additional disciplines or document types.
