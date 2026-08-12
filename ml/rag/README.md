# RAG Healthcare Information Assistant Module

**Owner**: Meghana

## Purpose
Implements Retrieval-Augmented Generation (RAG) using medical literature documents, chunking strategies, vector embeddings (FAISS/SentenceTransformers), and prompt templates to answer user health queries with grounded evidence.

## Structure
- `documents/`: Raw medical knowledge PDFs & text documents (Git ignored).
- `vector_store/`: Saved FAISS / vector index files (Git ignored).
- `src/`:
  - `ingestion.py`: Ingesting PDF/text medical knowledge sources.
  - `chunking.py`: Document text splitting into semantic chunks.
  - `embeddings.py`: Generating dense vector embeddings for text chunks.
  - `retriever.py`: FAISS similarity search & document retrieval.
  - `prompts.py`: System prompt templates & safety guardrails.
  - `chatbot.py`: RAG pipeline orchestrator for conversational responses.
