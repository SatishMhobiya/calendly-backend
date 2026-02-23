const express = require('express');
const cors = require('cors');

const authRoutes = require('./src/routes/auth.routes');
const availabilityRoutes = require('./src/routes/availability.routes');
const bookingLinkRoutes = require('./src/routes/bookingLink.routes');
const publicRoutes = require('./src/routes/public.routes');
const errorHandler = require('./src/middleware/errorHandler');

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    credentials: true,
  })
);

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/availability', availabilityRoutes);
app.use('/api/booking-links', bookingLinkRoutes);
app.use('/api/public', publicRoutes);

app.use(errorHandler);

module.exports = app;
