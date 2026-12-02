# Agentic AI Lab
Python backend for asking questions about a Git repository and reviewing proposed code changes.
## The engineering problem
A maintainer may remember what a function does and forget its name. Exact text search helps when the name is known. Semantic retrieval helps when a question describes the behaviour. The lab brings both paths into one code-grounded answer.
## From checkout to context
FastAPI accepts a repository URL and awaits ingestion. A Python Tree-sitter parser extracts symbols and source spans. PostgreSQL stores documents and chunks. A local Qdrant collection holds their embeddings.
## A decision about ranking
Dense search, PostgreSQL full-text search and symbol lookup produce different kinds of scores. Reciprocal rank fusion combines their positions. A cross-encoder reranks the candidates before context assembly. This gives an identifier match a route into the prompt even when its embedding ranks lower.
## Where human review fits
The LangGraph workflow passes typed state through retrieval, planning and proposed edits. A review interrupt accepts an approval decision before the executor and Git steps. The audit traced these nodes in source. End-to-end resume and remote push still need verification.
## What remains open
The HTTP ingestion path still waits for indexing, although a Celery task exists. Cross-service token compatibility, thread ownership checks and recovery across Git, SQL and the vector index need testing before wider use.
## What I would test next
Interrupt a sync between relational and vector writes, then reconcile both stores against the indexed commit. Record which chunks were restored and whether the same query retrieves stale source spans.