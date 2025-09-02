import Event from "../models/Event.js";
import Ticket from "../models/Ticket.js";
import User from "../models/User.js";

export const getSummary = async (_req, res) => {
  const [events, tickets, users] = await Promise.all([
    Event.countDocuments(),
    Ticket.find({}).populate("event", "price"),
    User.countDocuments()
  ]);

  const totalRevenue = tickets.reduce((sum, t) => sum + (t.event?.price || 0), 0);

  // Revenue by event (bar chart-friendly)
  const revenueByEventMap = {};
  tickets.forEach(t => {
    const title = t.event?.title || "Unknown";
    const price = t.event?.price || 0;
    revenueByEventMap[title] = (revenueByEventMap[title] || 0) + price;
  });
  const revenueByEvent = Object.entries(revenueByEventMap).map(([name, value]) => ({ name, value }));

  res.json({
    totals: {
      totalEvents: events,
      ticketsSold: tickets.length,
      totalUsers: users,
      totalRevenue
    },
    revenueByEvent
  });
};
