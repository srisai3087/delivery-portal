// src/models/DeliveryBoy.js
import mongoose from "mongoose";

const deliveryBoySchema = new mongoose.Schema({
  name: String,
  phone: String,
  hub: { type: mongoose.Schema.Types.ObjectId, ref: "Hub" },
});

export default mongoose.model("DeliveryBoy", deliveryBoySchema);
