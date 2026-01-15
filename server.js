const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (our frontend)
app.use(express.static(path.join(__dirname)));

// --- Sample Shipment Data ---
const shipments = {
    'SH-8829104': {
        id: 'SH-8829104',
        type: 'Sea Freight',
        container: '20ft Container',
        origin: 'Shanghai, China',
        destination: 'Tema Port, Ghana',
        status: 'In Transit',
        timeline: [
            { date: 'Oct 24, 2025 - 09:30 AM', title: 'Shipment Picked Up', location: 'Origin: Shanghai, China', completed: true },
            { date: 'Oct 26, 2025 - 04:15 PM', title: 'Loaded on Vessel', location: 'Vessel: NORTHERN JUPITER v.241', completed: true },
            { date: 'Nov 02, 2025 - 11:00 AM', title: 'Arrived at Transshipment Hub', location: 'Location: Singapore', completed: false },
            { date: 'Est. Nov 12, 2025', title: 'Arrival at Final Destination', location: 'Destination: Tema Port, Ghana', completed: false }
        ]
    },
    'SH-1234567': {
        id: 'SH-1234567',
        type: 'Air Freight',
        container: 'Pallet',
        origin: 'London, UK',
        destination: 'Accra, Ghana',
        status: 'Delivered',
        timeline: [
            { date: 'Nov 01, 2025 - 08:00 AM', title: 'Shipment Picked Up', location: 'Origin: London Heathrow', completed: true },
            { date: 'Nov 01, 2025 - 02:00 PM', title: 'Departed Origin Airport', location: 'Flight: BA2201', completed: true },
            { date: 'Nov 02, 2025 - 06:30 AM', title: 'Arrived at Destination', location: 'Kotoka International Airport', completed: true },
            { date: 'Nov 02, 2025 - 10:00 AM', title: 'Delivered to Recipient', location: 'Accra, Ghana', completed: true }
        ]
    },
    'SH-7890123': {
        id: 'SH-7890123',
        type: 'Road Freight',
        container: 'Full Truckload',
        origin: 'Lagos, Nigeria',
        destination: 'Accra, Ghana',
        status: 'In Transit',
        timeline: [
            { date: 'Nov 10, 2025 - 06:00 AM', title: 'Shipment Dispatched', location: 'Origin: Lagos, Nigeria', completed: true },
            { date: 'Nov 10, 2025 - 04:00 PM', title: 'Crossed Border', location: 'Seme Border Post', completed: true },
            { date: 'In Progress', title: 'En Route to Destination', location: 'Currently near Aflao', completed: false },
            { date: 'Est. Nov 11, 2025', title: 'Arrival at Destination', location: 'Accra Warehouse', completed: false }
        ]
    }
};

// Store contact submissions in memory (would use DB in production)
const contactSubmissions = [];
const quoteRequests = [];

// --- API Endpoints ---

// GET /api/track/:id - Get shipment tracking info
app.get('/api/track/:id', (req, res) => {
    const shipmentId = req.params.id.toUpperCase();
    const shipment = shipments[shipmentId];

    if (shipment) {
        res.json({ success: true, data: shipment });
    } else {
        res.status(404).json({ success: false, message: 'Shipment not found. Please check your tracking ID.' });
    }
});

// POST /api/contact - Handle contact form submissions
app.post('/api/contact', (req, res) => {
    const { name, email, service, message } = req.body;

    // Basic validation
    if (!name || !email || !message) {
        return res.status(400).json({ success: false, message: 'Please fill in all required fields.' });
    }

    // Store submission
    const submission = {
        id: Date.now(),
        name,
        email,
        service: service || 'General Inquiry',
        message,
        submittedAt: new Date().toISOString()
    };
    contactSubmissions.push(submission);

    console.log('New contact submission:', submission);

    res.json({ success: true, message: 'Thank you for your message. Our team will contact you shortly.' });
});

// POST /api/quote - Handle quote request submissions
app.post('/api/quote', (req, res) => {
    const { name, company, email, phone, service, cargoType, weight, dimensions, origin, destination, shippingDate, notes } = req.body;

    // Basic validation
    if (!name || !email || !phone || !service || !cargoType || !origin || !destination) {
        return res.status(400).json({ success: false, message: 'Please fill in all required fields.' });
    }

    // Store quote request
    const quoteRequest = {
        id: 'QR-' + Date.now(),
        name,
        company: company || 'N/A',
        email,
        phone,
        service,
        cargoType,
        weight: weight || 'Not specified',
        dimensions: dimensions || 'Not specified',
        origin,
        destination,
        shippingDate: shippingDate || 'Flexible',
        notes: notes || '',
        submittedAt: new Date().toISOString(),
        status: 'Pending'
    };
    quoteRequests.push(quoteRequest);

    console.log('New quote request:', quoteRequest);

    res.json({
        success: true,
        message: `Thank you! Your quote request (${quoteRequest.id}) has been received. Our team will respond within 24 hours.`,
        quoteId: quoteRequest.id
    });
});

// GET /api/submissions - View all submissions (for demo/admin purposes)
app.get('/api/submissions', (req, res) => {
    res.json({
        success: true,
        contacts: { count: contactSubmissions.length, data: contactSubmissions },
        quotes: { count: quoteRequests.length, data: quoteRequests }
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`
    ================================================
     SwiftHaul Logistics Server Running
    ================================================
     Local:   http://localhost:${PORT}
     
     API Endpoints:
       GET  /api/track/:id    - Track a shipment
       POST /api/contact      - Submit contact form
       POST /api/quote        - Submit quote request
       GET  /api/submissions  - View all submissions
       
     Sample Tracking IDs: SH-8829104, SH-1234567, SH-7890123
    ================================================
    `);
});
