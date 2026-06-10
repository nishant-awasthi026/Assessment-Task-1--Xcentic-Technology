const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth',  authRoutes);
app.use('/api/tasks', taskRoutes);

app.get('/', (req, res) => res.json({ success: true, data: { message: 'Task Manager API is running.' } }));

app.use((req, res) => res.status(404).json({ success: false, error: 'Route not found.' }));

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ success: false, error: 'Internal server error.' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
