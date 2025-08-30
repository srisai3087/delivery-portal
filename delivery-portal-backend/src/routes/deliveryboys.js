import express from "express";
import DeliveryBoy from "../models/DeliveryBoy.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

// Add delivery boy (only manager can do this)
router.post("/", auth(["manager"]), async (req, res) => {
  try {
    const { name, phone, hub } = req.body;
    if (!name || !phone || !hub) {
      return res.status(400).json({ message: "Missing fields" });
    }
    const boy = new DeliveryBoy({ name, phone, hub });
    await boy.save();
    res.status(201).json(boy);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get all delivery boys
router.get("/", auth(), async (req, res) => {
  try {
    const boys = await DeliveryBoy.find().populate("hub");
    res.json(boys);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Remove delivery boy (only manager)
router.delete("/:id", auth(["manager"]), async (req, res) => {
  try {
    const boy = await DeliveryBoy.findByIdAndDelete(req.params.id);
    if (!boy) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
