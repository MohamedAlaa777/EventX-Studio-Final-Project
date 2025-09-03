import { BrowserRouter as Router, Routes, Route, Navigate, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Events from "./pages/Events";
import MyBookings from "./pages/MyBookings";
import AdminDashboard from "./pages/AdminDashboard";
import EventDetails from "./pages/EventDetails";
import PaymentSuccess from "./pages/PaymentSuccess";
import AdminEvents from "./pages/AdminEvents";

export default function App() {
  const [user, setUser] = useState(null);

  // Safe load user from localStorage
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser && storedUser !== "undefined") {
        setUser(JSON.parse(storedUser));
      } else {
        setUser(null);
        localStorage.removeItem("user"); // clean invalid data
        localStorage.removeItem("token");
      }
    } catch (err) {
      console.error("Failed to parse user from localStorage", err);
      setUser(null);
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    }
  }, []);

  // logout handler
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <Router>
      {/* Navbar */}
      <nav className="p-4 bg-blue-600 text-white flex justify-between">
        <Link to="/" className="font-bold">EventX Studio</Link>
        <div className="flex items-center space-x-4">
          <Link to="/events">Events</Link>

          {user ? (
            <>
              <Link to="/my-bookings">My Bookings</Link>
              {user.role === "admin" && (
                <>
                  <Link to="/admin-dashboard">Admin Dashboard</Link>
                  <Link to="/admin/events">Manage Events</Link>
                </>
              )}
              <button 
                onClick={handleLogout} 
                className="bg-red-500 px-3 py-1 rounded hover:bg-red-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </nav>

      {/* Routes */}
      <div className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/register" element={<Register />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />

          <Route
            path="/my-bookings"
            element={user ? <MyBookings /> : <Navigate to="/login" />}
          />

          <Route
            path="/admin-dashboard"
            element={user?.role === "admin" ? <AdminDashboard /> : <Navigate to="/" />}
          />

          <Route
            path="/admin/events"
            element={user?.role === "admin" ? <AdminEvents /> : <Navigate to="/" />}
          />

          <Route path="*" element={<h1>404 - Page not found</h1>} />
        </Routes>
      </div>
    </Router>
  );
}
