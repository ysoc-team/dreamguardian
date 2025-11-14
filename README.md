# DreamGuardian Architecture

## Overview
DreamGuardian is a sleep and wellness app for seniors. It collects user sleep data, analyzes it using AI, and displays actionable insights for both seniors and caregivers. TiDB Cloud is used as the backend database, and Chat2Query API generates SQL queries automatically.

## Architecture

```mermaid
graph LR
    A[User Device / Mobile App] -->|Sends sleep & wellness data| B[React Frontend]
    B -->|API Requests| C[TiDB Cloud Chat2Query Data App]
    C -->|Generates & Executes SQL| D[TiDB Cloud Database Cluster]
    D -->|Returns query results| C
    C -->|Processed Insights| B
    B -->|Displays Alerts & Recommendations| A
    B -->|Caregiver Dashboard Access| E[Caregiver Device]
