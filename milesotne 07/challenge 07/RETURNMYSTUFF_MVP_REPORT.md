# ReturnMyStuff MVP Budget Report

**Challenge:** The 40-Point Sprint | Challenge #7  
**Role:** Lead Engineer  
**Sprint capacity:** 40 Story Points  
**Product:** ReturnMyStuff, a student lending tracker

## Step 1 — MVP Feature Selection

The MVP selects the smallest coherent feature set that supports the complete core workflow: recording an item and borrower, viewing active loans, and reminding the borrower.

| Selected feature | Story points | MVP responsibility |
|---|---:|---|
| Manual Text & Photo Upload | 5 | Records the item name, borrower, and optional photo with minimal complexity. |
| Inventory Dashboard | 15 | Shows all currently lent items, who has each item, and how long it has been out. |
| 1-Click “Polite Nudge” SMS Button | 10 | Lets the lender send a friendly return reminder to the borrower. |
| Push Notification Due Dates | 10 | Adds automatic reminders as a due date approaches, reducing forgotten returns. |
| **Total** | **40** | **Exactly within the sprint budget.** |

This selection deliberately covers the three required user actions in sequence. A lender can create a loan record, review the outstanding-loan list, and initiate a reminder. The due-date notifications strengthen the reminder workflow without displacing any core capability.

## Step 2 — Smart Engineering Trade-Off

I did not choose the **AI Photo Auto-Categorizer**, which costs 30 points, because automatic identification is a convenience rather than a requirement for tracking a loan. Instead, I chose **Manual Text & Photo Upload** for 5 points. A simple item name and optional photo capture the information the product needs, while avoiding AI integration, model errors, extra infrastructure, and testing overhead. This trade-off saves 25 points and leaves enough capacity for the dashboard, SMS reminder, and due-date notifications required for a useful first release.

## Step 3 — Scope Creep Callout

The **Blockchain Collateral System** should not be included in the MVP. At 40 points, it consumes the entire sprint budget while still failing to provide the basic ability to record, view, or remind users about lent items. It introduces wallet, custody, transaction, security, and recovery concerns before the product has validated whether students need digital collateral. It is therefore a classic Day-1 scope-creep trap: technically impressive, expensive, and unrelated to the minimum workflow that makes ReturnMyStuff useful.

## Engineering Decision Summary

The release prioritizes a dependable end-to-end workflow over novelty. The selected features use every available point, but none is a budget-buster or a prerequisite for infrastructure that the MVP does not yet need. Features such as in-app chat, the public trust leaderboard, AI categorization, and blockchain collateral remain intentionally deferred until real usage demonstrates a clear need and the team can fund them without putting the core product at risk.

> **Launch principle:** ship the smallest product that completes the user’s job, then use evidence from real users to decide what earns the next sprint’s budget.

---

**Submission checklist:** selected features included; total calculated; one trade-off explained; one scope-creep feature rejected; total does not exceed 40 points.
