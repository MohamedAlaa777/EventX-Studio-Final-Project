const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    event: { type: mongoose.Schema.Types.ObjectId, ref: "Event", required: true },
    bookingCode: { type: String, unique: true }, //  QR Code value
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
