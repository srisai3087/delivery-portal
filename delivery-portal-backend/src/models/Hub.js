// src/models/Hub.js
import mongoose from "mongoose";

const hubSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true }
});

export default mongoose.model("Hub", hubSchema);
