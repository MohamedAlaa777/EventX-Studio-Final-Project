import { useEffect, useState } from "react";
import axios from "axios";
import { QRCodeCanvas } from "qrcode.react";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:5000/api/bookings/my",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setBookings(data);
      } catch (error) {
        console.error("Error fetching bookings:", error);
      }
    };
    fetchBookings();
  }, [token]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">My Bookings</h1>

      {bookings.length === 0 && <p>No bookings yet.</p>}

      <div className="space-y-6">
        {bookings.map((booking) => (
          <div
            key={booking._id}
            className="bg-white p-4 rounded shadow hover:shadow-lg transition"
          >
            {booking.event ? (
              <>
                <h2 className="text-lg font-bold">{booking.event.title}</h2>
                <p className="text-gray-700">{booking.event.description}</p>
                <p className="text-gray-500 mt-1">
                  {new Date(booking.event.date).toDateString()}
                </p>
              </>
            ) : (
              <p className="text-red-500">Event has been removed</p>
            )}

            <div className="mt-4 flex justify-center">
              <QRCodeCanvas
                value={booking.bookingCode || booking._id}
                size={128}
              />
            </div>

            <p className="text-sm text-gray-500 mt-2">
              Ticket Code: {booking.bookingCode || "N/A"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
