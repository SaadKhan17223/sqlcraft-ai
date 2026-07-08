# 🗄️ SQLCraft AI

> Describe what data you need in plain English. AI writes optimized SQL with explanation, performance notes, index suggestions, and alternative approaches — in seconds.

[![Live Demo](https://img.shields.io/badge/Live-Demo-10b981)](https://your-vercel-url.vercel.app)
[![React](https://img.shields.io/badge/React-18-blue)]()
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)]()
[![Groq](https://img.shields.io/badge/Groq-LLaMA_3.3_70B-orange)]()

---

## Features

- 💬 **Natural Language Input** — describe what you need, no SQL knowledge required
- 🗃️ **Schema-Aware** — paste your CREATE TABLE statements for accurate column/table references
- 📄 **Optimized SQL Output** — properly formatted, dialect-specific SQL
- 🔢 **Step-by-Step Breakdown** — each clause explained in plain English
- ⚡ **Performance Notes** — table scan warnings, join order advice, bottleneck detection
- 🗂️ **Index Suggestions** — auto-generated CREATE INDEX statements with reasoning
- 🔀 **Alternative Approach** — second way to write the same query when applicable
- ↩️ **Inline Refine** — tweak results without going back to the input screen
- 🕐 **Query History** — last 8 queries saved locally for quick reload
- 🔒 Privacy-first — keys stored in session only

## Supported Databases

| Database | Dialect |
|----------|---------|
| 🐘 PostgreSQL | Full PostgreSQL syntax |
| 🐬 MySQL | MySQL 8+ syntax |
| 🪟 SQL Server | T-SQL syntax |
| 📦 SQLite | SQLite syntax |

## Tech Stack

- React 18 + TypeScript + Vite
- Groq API (LLaMA 3.3 70B) — free tier
- Zero external UI dependencies
- Deployed on Vercel

## Running Locally

git clone https://github.com/SaadKhan17223/sqlcraft-ai
cd sqlcraft-ai
npm install
npm run dev

Get a free Groq API key at https://console.groq.com
