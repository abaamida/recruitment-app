const express = require('express');
const mongoose = require('mongoose');
const app = express();

require('dotenv').config();

// Import your route files
const notificationRoutes = require('./routes/notifications');
const userRoutes = require('./routes/users');
const offerRoutes = require('./routes/offers');
const applicationRoutes = require('./routes/application');
const fileRoutes = require('./routes/file');
const statsRoutes = require('./routes/stats');
// Middlewares
app.use(express.json()); // Parses incoming JSON requests
app.use(express.urlencoded({ extended: true }));
// Connect to MongoDB Atlas
mongoose.connect(process.env.DB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ Connected to MongoDB Atlas'))
.catch((err) => console.error('❌ MongoDB connection error:', err));


// Route mounting
app.use('/users', userRoutes); // All routes in users.js start with /users
app.use('/offers', offerRoutes);
app.use('/application',applicationRoutes)
app.use('/api', notificationRoutes);
app.use('/api', fileRoutes);
app.use('/stats', statsRoutes);
// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`📡 Server listening on port ${PORT}`);
});
