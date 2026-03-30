const express = require('express');
const app = express();

const noteRoutes = require('./routes/noteRoutes');

// Middleware
app.use(express.json());

// Routes
app.use('/notes', noteRoutes);

// Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});