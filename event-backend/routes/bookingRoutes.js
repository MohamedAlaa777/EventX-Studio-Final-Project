import express from "express";
import { v4 as uuidv4 } from "uuid";
import Booking from "../models/Booking.js";
import Event from "../models/Event.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";


const router = express.Router();

// Book an event
router.post("/", protect, async (req, res) => {
  const { eventId } = req.body;

  try {
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: "Event not found" });

    const booking = await Booking.create({
        user: req.user.id,
        event: eventId,
        bookingCode: uuidv4(), // unique code
    });

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: "Booking failed" });
  }
});

// Get current user’s bookings
router.get("/my", protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id }).populate("event");
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Error fetching bookings" });
  }
});


// Book an event (User)
router.post("/:eventId", protect, async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId);
    if (!event) return res.status(404).json({ message: "Event not found" });

    const booking = await Booking.create({
      user: req.user.id,
      event: event._id,
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: "Error booking event", error });
  }
});

// Get my bookings (User)
router.get("/my", protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate("event", "title date location");
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Error fetching your bookings", error });
  }
});

// Cancel booking (User)
router.delete("/:id", protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    if (booking.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    booking.status = "cancelled";
    await booking.save();
    res.json({ message: "Booking cancelled", booking });
  } catch (error) {
    res.status(500).json({ message: "Error cancelling booking", error });
  }
});

// Get all bookings (Admin only)
router.get("/", protect, adminOnly, async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email")
      .populate("event", "title date location");
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Error fetching bookings", error });
  }
});

export default router;
