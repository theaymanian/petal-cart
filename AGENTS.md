# Project Architecture

- Category styling is driven by optional `Category.theme` metadata and shared semantic CSS tokens, so every category view stays consistent without scattered color checks.
- New default collections are merged once by stable IDs, so they reach existing stores without overwriting admin edits or restoring items removed later.