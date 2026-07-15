const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();

// Middleware 
app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, '/')));

// MongoDB Schema Setup
const BookingSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: String,
    date: { type: String, required: true },
    location: { type: String, required: true },
    service: { type: String, required: true },
    notes: String,
    status: { type: String, default: 'Pending' },
    createdAt: { type: Date, default: Date.now }
});

const Booking = mongoose.model('Booking', BookingSchema);

// API Route: Handle Booking Form Submission
app.post('/api/bookings', async (req, res) => {
    try {
        const newBooking = new Booking(req.body);
        await newBooking.save();
        res.status(201).json({ success: true, message: "Booking Request Saved!" });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// API Route: Fetch All Bookings for Admin Area
app.get('/api/admin/bookings', async (req, res) => {
    try {
        const bookings = await Booking.find().sort({ createdAt: -1 });
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// Serve frontend routing fallback
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Port and DB Connection
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/yamunaMakeup";

mongoose.connect(MONGO_URI)
    .then(() => console.log("Connected to secure MongoDB Database"))
    .catch(err => console.error("Database connection failure:", err));

app.listen(PORT, () => console.log(`Server blasting off on port ${PORT}`));
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
