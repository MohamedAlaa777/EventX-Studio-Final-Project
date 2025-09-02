import { Link } from "react-router-dom";

export default function PaymentSuccess() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-green-50">
      <div className="bg-white shadow-lg rounded-lg p-8 text-center">
        <h1 className="text-3xl font-bold text-green-600 mb-4">
          Payment Successful!
        </h1>
        <p className="text-gray-700 mb-6">
          Your booking has been confirmed. 
        </p>
        <Link
          to="/events"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Back to Events
        </Link>
      </div>
    </div>
  );
}
