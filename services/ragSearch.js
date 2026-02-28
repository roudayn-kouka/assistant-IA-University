// services/ragSearch.js
import Chunk from "../models/chunk.js";
import { InferenceClient } from "@huggingface/inference";

console.log("HF_API_KEY:", process.env.HF_API_KEY);

// initialise Hugging Face client (passer la clé en string)
const hf = new InferenceClient(process.env.HF_API_KEY);

// Similarité cosinus
function cosineSimilarity(vecA, vecB) {
  let dot = 0, normA = 0, normB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dot += vecA[i] * vecB[i];
    normA += vecA[i] ** 2;
    normB += vecB[i] ** 2;
  }
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

// Récupérer chunks pertinents
export async function getRelevantChunks(question, facultyId, topK = 5) {
  // obtenir embedding de la question depuis HF
  const embeddingResponse = await hf.featureExtraction({
    model: "sentence-transformers/all-MiniLM-L6-v2",
    inputs: question
  });

  const questionEmbedding = embeddingResponse[0];

  const chunks = await Chunk.find({ facultyId });

  const scoredChunks = chunks.map(c => ({
    text: c.chunkText,
    score: cosineSimilarity(questionEmbedding, c.embedding)
  }));

  return scoredChunks
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map(c => c.text);
}