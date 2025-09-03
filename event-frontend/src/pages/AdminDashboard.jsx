import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [code, setCode] = useState("");
  const [validation, setValidation] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:5000/api/admin/bookings",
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

  const validateTicket = async () => {
    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/admin/validate-ticket",
        { bookingCode: code },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setValidation(
        `${data.message} - ${data.booking?.user?.name || "Unknown User"}`
      );
    } catch (error) {
      setValidation("Invalid Ticket");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      {/* Ticket Validation */}
      <div className="mt-6 p-4 bg-gray-100 rounded">
        <h2 className="font-bold mb-2">Validate Ticket</h2>
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Enter Booking Code"
          className="border p-2 mr-2"
        />
        <button
          onClick={validateTicket}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Validate
        </button>
        {validation && <p className="mt-2">{validation}</p>}
      </div>

      {/* All Bookings */}
      <div className="mt-6">
        <h2 className="font-bold mb-2">All Bookings</h2>
        <ul className="space-y-2">
          {bookings.map((b) => (
            <li key={b._id} className="p-2 bg-white rounded shadow">
              <p>
                {b.user?.name || "Unknown User"} booked{" "}
                <strong>{b.event?.title || "Deleted Event"}</strong> Code:{" "}
                {b.bookingCode || "N/A"}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
