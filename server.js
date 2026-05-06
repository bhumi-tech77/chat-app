const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./config/database');
const router = require('./routes');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 8000;

const corsOptions = {
    origin: ['http://localhost:3000', 'http://localhost:3001'],
    credentials: true,
}
connectDB();

// Middleware
app.use(cors(corsOptions));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/api', router);







// ✅ Add this route
app.get('/', (req, res) => {
    res.send('Backend is running 🚀');
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})