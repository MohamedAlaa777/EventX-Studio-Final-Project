import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Events() {
  const [events, setEvents] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/events", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setEvents(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchEvents();
  }, [token]);

  const handleBooking = async (eventId) => {
    try {
      await axios.post(
        "http://localhost:5000/api/bookings",
        { eventId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Booking successful!");
    } catch (error) {
      alert("Booking failed!");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Available Events</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <div key={event._id} className="bg-white shadow rounded p-4">
            <h2 className="text-xl font-bold">{event.title}</h2>
            <p className="text-gray-600">{event.description}</p>
            <p className="mt-2">{event.location}</p>
            <p>{new Date(event.date).toDateString()}</p>

        <div className="flex gap-2 mt-3">
            <button
                onClick={() => handleBooking(event._id)}
                className="bg-blue-600 text-white px-4 py-2 rounded"
            >
                Book Now
            </button>
            <Link
                to={`/events/${event._id}`}
                className="bg-green-600 text-white px-4 py-2 rounded"
            >
                View Details
            </Link>
        </div>
    </div>
        ))}
      </div>
    </div>
  );
}
