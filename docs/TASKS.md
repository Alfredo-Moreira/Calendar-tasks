# Tasks

## Overview

A shared household task list that allows members to create, assign, and track tasks. Tasks are household-scoped — all members can see all tasks, but permissions vary by role.

## Task Attributes

| Field | Type | Description |
|-------|------|-------------|
| `title` | String | Task name (required) |
| `description` | String | Additional detail |
| `assignedTo` | ObjectId | Household member this task is assigned to |
| `createdBy` | ObjectId | Member who created the task |
| `priority` | Enum | `low`, `medium`, `high` |
| `category` | String | Free-text grouping (e.g., "Groceries", "Chores", "School") |
| `status` | Enum | `pending`, `in_progress`, `completed` |
| `dueDate` | Date | When the task is due |
| `completedAt` | Date | Timestamp of completion (set automatically) |

## Permissions by Role

| Action | Head of Household | Adult | Child / Dependent |
|--------|-------------------|-------|-------------------|
| Create task | Yes | Yes | No |
| Edit any task | Yes | Yes | No |
| Delete any task | Yes | Yes | No |
| Assign to anyone | Yes | Yes | No |
| Complete own assigned task | Yes | Yes | Yes |
| View all tasks | Yes | Yes | Yes |

## Filtering

The task list supports filtering by:

- **Assignee** — view tasks for a specific member or all members
- **Status** — pending, in progress, completed
- **Priority** — low, medium, high
- **Category** — free-text categories

## Cleanup

Completed tasks are automatically deleted after 30 days by the daily cleanup cron job. This keeps the database lean while allowing members to review recently finished work.
