import mongoose from "mongoose";

const chunkSchema = new mongoose.Schema({
  facultyId: { type: String, required: true, index: true },
  documentName: { type: String, required: true },
  chunkText: { type: String, required: true },
  embedding: { type: [Number], required: true },
  chunkIndex: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Chunk || mongoose.model("Chunk", chunkSchema);