import express from "express";
import Event from "../models/Event.js";
import Booking from "../models/Booking.js";
import { protect } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/adminMiddleware.js";

const router = express.Router();

// Create Event
router.post("/events", protect, isAdmin, async (req, res) => {
  try {
    const event = await Event.create(req.body);
    res.json(event);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get All Bookings
router.get("/bookings", protect, isAdmin, async (req, res) => {
  const bookings = await Booking.find().populate("user").populate("event");
  res.json(bookings);
});

// Validate Ticket by Booking Code
router.post("/validate-ticket", protect, isAdmin, async (req, res) => {
  const { bookingCode } = req.body;
  const booking = await Booking.findOne({ bookingCode }).populate("user").populate("event");

  if (!booking) return res.status(404).json({ message: "Invalid Ticket" });
  res.json({ message: "Valid Ticket", booking });
});

export default router;
