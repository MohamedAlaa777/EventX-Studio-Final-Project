import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import CheckoutButton from "./CheckoutButton";

export default function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/events/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setEvent(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchEvent();
  }, [id, token]);

  if (!event) return <p>Loading...</p>;

  return (
    <div className="max-w-2xl mx-auto bg-white shadow rounded p-6">
      <h1 className="text-3xl font-bold mb-2">{event.title}</h1>
      <p className="text-gray-600">{event.description}</p>
      <p className="mt-3"><strong>Location:</strong> {event.location}</p>
      <p><strong>Date:</strong> {new Date(event.date).toLocaleString()}</p>
      <p><strong>Organizer:</strong> {event.organizer}</p>
      <p><strong>Price:</strong> ${event.price}</p>

      <div className="mt-4">
        <CheckoutButton eventId={event._id} tickets={1} price={event.price} />
      </div>
    </div>
  );
}
