import axios from "axios";
import { useNavigate } from "react-router-dom";

function CheckoutButton({ eventId, tickets, price }) {
  const navigate = useNavigate();

  const handleCheckout = async () => {
    try {
      // Simulate payment delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // After "payment", confirm booking
      await axios.post(
  "http://localhost:5000/api/bookings",
  {
    eventId,
    tickets,
    price,
  },
  {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  }
);

      // redirect to success page
      navigate("/payment-success");
    } catch (err) {
      console.error(err);
      alert("Payment/Booking failed");
    }
  };

  return (
    <button
      onClick={handleCheckout}
      className="bg-blue-600 text-white px-4 py-2 rounded"
    >
      Pay & Confirm Booking
    </button>
  );
}

export default CheckoutButton;
