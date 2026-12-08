---
title: Why OCR Is Not Document Reconciliation
description: OCR turns page images into text. Reconciliation checks whether related facts across documents agree, satisfy defined rules and carry traceable evidence.
status: published
order: 1
topic: Reconciliation
tags:
  - Document processing
  - Evidence
  - Validation
---

## Text extraction answers only the first question

Optical character recognition (OCR) converts a scan or image into machine-readable text. It can help locate a supplier name, quantity or clause. The extracted text is not, by itself, evidence that the value is correct or consistent with another source.

A purchase invoice can be read accurately while containing a quantity that differs from the purchase order. A drawing schedule and a bill of quantities can both be legible while referring to different revisions or measurement bases. OCR does not resolve those relationships.

## Reconciliation needs context and rules

A reconciliation workflow first identifies the documents and versions that belong together. It then extracts typed fields, normalises names and units, maps comparable entities, and applies explicit rules to the resulting values. Those rules may cover exact matches, permitted tolerances, required fields, totals or precedence between sources.

The system should preserve where each value came from: document identifier, revision, page, table or clause. That lets a reviewer move from a flagged comparison back to the source instead of trusting an unexplained result.

## Uncertainty is part of the result

Some fields will be ambiguous, missing or difficult to match. A sound system distinguishes those cases from confirmed discrepancies and routes them for review. It should not convert low-confidence extraction into a confident business decision.

Measure extraction, matching and rule outcomes separately against representative labelled examples. That makes it possible to identify whether a failure came from reading the page, linking the right records or applying an incomplete rule.

OCR is a useful component. Reconciliation is the larger operational process around it: evidence, relationships, validation, uncertainty and accountable review.
