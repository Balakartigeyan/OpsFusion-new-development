// Minimal local AI service stub used by /api/ai

export async function answerQuery(question: string, context = '') {
  // In a full system: call Ollama/OpenAI or an internal RAG pipeline
  return {
    answer: `(stub) I received your question: ${question}`,
    sources: []
  }
}
