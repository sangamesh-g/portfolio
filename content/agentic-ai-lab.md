# Agentic AI Lab
A backend that indexes a Git repository so developers can ask questions about its code and see relevant source snippets.
## How repository search works
I used Tree-sitter to extract functions and other symbols. I combined keyword, semantic and symbol search so the system can find code by exact name or by what it does. I also implemented incremental indexing based on Git changes.
## Why I added a review step
I used LangGraph to route proposed edits through a human approval step. The workflow and review step are in the code; end-to-end resume and remote push still need verification.
