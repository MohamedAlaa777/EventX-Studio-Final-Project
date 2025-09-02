import { useEffect, useState } from "react";
import axios from "axios";
import { QRCodeCanvas } from "qrcode.react";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/bookings/my", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setBookings(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchBookings();
  }, [token]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">My Bookings</h1>
      <div className="space-y-4">
        {bookings.length === 0 && <p>No bookings yet.</p>}

        {bookings.map((booking) => (
          <div key={booking._id} className="bg-white p-4 rounded shadow">
            <h2 className="text-lg font-bold">{booking.event.title}</h2>
            <p>{booking.event.description}</p>
            <p>{new Date(booking.event.date).toDateString()}</p>

            {/*Only render ONE QR code per booking */}
            <div className="mt-4 flex justify-center">
              <QRCodeCanvas
                value={booking.bookingCode} // or booking._id if no bookingCode
                size={128}
              />
            </div>

            <p className="text-sm text-gray-500 mt-2">
              Ticket Code: {booking.bookingCode}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
