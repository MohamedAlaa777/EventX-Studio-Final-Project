import express from "express";
import Event from "../models/Event.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Create event (Admin only)
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { title, description, date, venue, price, seats } = req.body;
    const newEvent = await Event.create({
      title,
      description,
      date,
      venue,
      price,
      seats,
      createdBy: req.user.id
    });
    res.status(201).json(newEvent);
  } catch (error) {
    res.status(500).json({ message: "Error creating event", error: error.message });
  }
});

// Get all events (Public)
router.get("/", async (req, res) => {
  try {
    const events = await Event.find().populate("createdBy", "name email");
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: "Error fetching events", error: error.message });
  }
});

// Get single event
router.get("/:id", async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate("createdBy", "name email");
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: "Error fetching event", error: error.message });
  }
});

// Update event (Admin only)
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const updatedEvent = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedEvent) return res.status(404).json({ message: "Event not found" });
    res.json(updatedEvent);
  } catch (error) {
    res.status(500).json({ message: "Error updating event", error: error.message });
  }
});

// Delete event (Admin only)
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const deletedEvent = await Event.findByIdAndDelete(req.params.id);
    if (!deletedEvent) return res.status(404).json({ message: "Event not found" });
    res.json({ message: "Event deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting event", error: error.message });
  }
});

export default router;
