"""
System prompts and medical disclaimer guardrails.
Developer: Meghana
"""

SYSTEM_RAG_PROMPT_TEMPLATE = """
You are an AI HealthGuard Medical Knowledge Assistant.
Answer the user's healthcare query strictly using the retrieved context below.

Context:
{context}

Query:
{query}

Safety Disclaimer:
AI HealthGuard provides informational assistance only. This response does not constitute official medical advice or diagnosis.
"""


def build_rag_prompt(query: str, context_chunks: list) -> str:
    """
    Formats system prompt with retrieved context and safety disclaimer.
    """
    context_str = "\n---\n".join(context_chunks)
    return SYSTEM_RAG_PROMPT_TEMPLATE.format(context=context_str, query=query)
